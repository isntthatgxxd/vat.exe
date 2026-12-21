// Keep disabled until the blog’s privacy and consent procedures are ready.
const analyticsEnabled = false;
// Increment when a change requires visitors to consent again.
const policyVersion = 1;
const dismissedKey = 'vat.exe:cookie-notice-dismissed';
const storageCheckKey = 'vat.exe:analytics-storage-check';
const consentKey = 'vat.exe:analytics-consent';
const measurementId = 'G-MG5NGGPGVW';
const disableKey = 'ga-disable-G-MG5NGGPGVW' as const;
const deniedConsent = {
	ad_storage: 'denied',
	ad_user_data: 'denied',
	ad_personalization: 'denied',
	analytics_storage: 'denied',
};
const cookiePrefix = 'vat_exe_analytics';
const blogPath = '/vat.exe';
const containerUrl = 'https://www.googletagmanager.com/gtm.js?id=GTM-NFFD6KM8';

type Consent = 'granted' | 'denied';
type Preference = {
	state: Consent;
	updatedAt: number;
	expiresAt: number;
	policyVersion: number;
};

function expiryFor(state: Consent, updatedAt: number) {
	const expiry = new Date(updatedAt);
	const day = expiry.getUTCDate();
	const months = state === 'granted' ? 12 : 3;
	expiry.setUTCMonth(expiry.getUTCMonth() + months + 1, 0);
	expiry.setUTCDate(Math.min(day, expiry.getUTCDate()));
	return expiry.getTime();
}

function parsePreference(raw: string | null, now: number): Preference | null {
	if (!raw) return null;
	try {
		const value: Partial<Preference> | null = JSON.parse(raw);
		if (!value || (value.state !== 'granted' && value.state !== 'denied') ||
			typeof value.updatedAt !== 'number' || typeof value.expiresAt !== 'number' ||
			!Number.isSafeInteger(value.updatedAt) || value.updatedAt <= 0 || value.updatedAt > now ||
			value.policyVersion !== policyVersion || value.expiresAt !== expiryFor(value.state, value.updatedAt) ||
			value.expiresAt <= now) return null;
		return { state: value.state, updatedAt: value.updatedAt, expiresAt: value.expiresAt, policyVersion };
	} catch {
		return null;
	}
}
type AnalyticsWindow = Window & { dataLayer?: unknown[]; [disableKey]?: boolean };

function clearAnalyticsCookies() {
	const cookies = document.cookie.split(';').map((cookie) => cookie.trim().split('=')[0]);
	for (const name of cookies) {
		const prefixed = name === `${cookiePrefix}_ga` ||
			name === `${cookiePrefix}_ga_${measurementId.slice(2)}`;
		const streamCookie = name === `_ga_${measurementId.slice(2)}`;
		if (!prefixed && !streamCookie) continue;

		// The unprefixed session cookie is safe to remove only within this blog's path.
		const paths = prefixed ? [blogPath, `${blogPath}/`, '/'] : [blogPath, `${blogPath}/`];
		for (const path of paths) {
			const expired = `${name}=; Max-Age=0; Path=${path}; Secure`;
			document.cookie = expired;
			document.cookie = `${expired}; Domain=${window.location.hostname}`;
		}
	}
}

export function setupCookieConsent() {
	const dialog = document.querySelector<HTMLElement>('#cookie-consent');
	const trigger = document.querySelector<HTMLButtonElement>('[data-cookie-settings-open]');
	const closeButton = dialog?.querySelector<HTMLButtonElement>('[data-cookie-close]');
	const status = dialog?.querySelector<HTMLElement>('#cookie-consent-status');
	if (!dialog || !closeButton || !status) return;

	const analytics = window as AnalyticsWindow;
	const { origin, pathname } = window.location;
	const publicSite = import.meta.env.PROD && origin === new URL(import.meta.env.SITE).origin &&
		(pathname === blogPath || pathname.startsWith(`${blogPath}/`));
	let container: HTMLScriptElement | undefined;
	let preference: Preference | null = null;
	let storageAvailable = true;
	let dismissed = false;
	let expiryTimer: number | undefined;

	function readPreferences() {
		try {
			const raw = localStorage.getItem(consentKey);
			localStorage.setItem(storageCheckKey, '1');
			localStorage.removeItem(storageCheckKey);
			const dismissal = sessionStorage.getItem(dismissedKey) ?? '';
			sessionStorage.setItem(dismissedKey, dismissal);
			dismissed ||= dismissal === String(policyVersion);
			preference = parsePreference(raw, Date.now());
			storageAvailable = true;
		} catch {
			preference = null;
			storageAvailable = false;
		}
	}

	function gtag(..._command: unknown[]) {
		(analytics.dataLayer ??= []).push(arguments);
	}

	function applyConsent() {
		if (!publicSite) return;
		const granted = analyticsEnabled && storageAvailable && preference?.state === 'granted';
		analytics[disableKey] = !granted;
		if (!granted) {
			if (container) gtag('consent', 'update', deniedConsent);
			clearAnalyticsCookies();
			if (container) {
				container.remove();
				window.location.reload();
			}
			return;
		}
		if (container) return;

		gtag('consent', 'default', deniedConsent);
		gtag('set', { cookie_prefix: cookiePrefix, cookie_path: blogPath });
		gtag('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
		analytics.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

		container = document.createElement('script');
		container.async = true;
		container.src = containerUrl;
		document.head.append(container);
	}

	function open(manual: boolean) {
		if (!dialog || !status || !closeButton) return;
		status.hidden = storageAvailable;
		dialog.inert = false;
		// Establish the initial animation frame even when opening before first paint.
		dialog.getBoundingClientRect();
		dialog.classList.add('is-open');
		if (manual) closeButton.focus({ preventScroll: true });
	}

	function close() {
		if (!dialog) return;
		if (dialog.contains(document.activeElement)) trigger?.focus({ preventScroll: true });
		dialog.inert = true;
		dialog.classList.remove('is-open');
	}

	function dismiss() {
		if (!preference) {
			dismissed = true;
			try {
				sessionStorage.setItem(dismissedKey, String(policyVersion));
			} catch {
				storageAvailable = false;
				applyConsent();
			}
		}
		close();
	}

	trigger?.addEventListener('click', () => {
		syncPreferences(false);
		open(true);
	});
	closeButton.addEventListener('click', dismiss);
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && !event.defaultPrevented && !dialog.inert) {
			event.preventDefault();
			dismiss();
		}
	});

	for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-cookie-choice]')) {
		button.addEventListener('click', () => {
			const choice = button.dataset.cookieChoice === 'granted' ? 'granted' : 'denied';
			readPreferences();
			try {
				if (!storageAvailable) {
					if (choice === 'denied') localStorage.removeItem(consentKey);
					throw new Error('Consent storage is unavailable.');
				}
				const updatedAt = Date.now();
				const next = { state: choice, updatedAt, expiresAt: expiryFor(choice, updatedAt), policyVersion };
				// Remove any saved grant before writing a denial.
				if (choice === 'denied') localStorage.removeItem(consentKey);
				localStorage.setItem(consentKey, JSON.stringify(next));
				dismissed = false;
				sessionStorage.removeItem(dismissedKey);
				preference = next;
				close();
			} catch {
				storageAvailable = false;
				preference = null;
				try { localStorage.removeItem(consentKey); } catch { /* Storage is unavailable. */ }
				status.hidden = false;
			}
			applyConsent();
			scheduleExpiry();
		});
	}

	function scheduleExpiry() {
		window.clearTimeout(expiryTimer);
		if (preference) {
			// The browser timeout limit is shorter than either calendar period.
			const delay = Math.min(2_147_483_647, Math.max(0, preference.expiresAt - Date.now()));
			expiryTimer = window.setTimeout(() => syncPreferences(), delay);
		}
	}

	function syncPreferences(autoOpen = true) {
		readPreferences();
		if (status) status.hidden = storageAvailable;
		applyConsent();
		scheduleExpiry();
		if (autoOpen && !preference && !dismissed && dialog?.inert) open(false);
	}

	window.addEventListener('storage', (event) => {
		if (event.key !== consentKey && event.key !== null) return;
		// A choice made in another tab supersedes an earlier dismissal in this tab.
		if (parsePreference(event.newValue, Date.now())) {
			dismissed = false;
			try { sessionStorage.removeItem(dismissedKey); } catch { /* Read will disable analytics. */ }
		}
		syncPreferences();
	});
	window.addEventListener('pageshow', (event) => {
		if (event.persisted) syncPreferences();
	});
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') syncPreferences();
	});

	syncPreferences();
}
