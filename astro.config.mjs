// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://jiaaahnhwang.github.io',
	base: '/vat.exe',
	markdown: {
		shikiConfig: {
			theme: 'github-light',
		},
	},
});
