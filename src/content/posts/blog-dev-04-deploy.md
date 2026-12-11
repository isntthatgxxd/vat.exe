---
title: "[04] GitHub Pages를 이용한 블로그 배포"
description: "티스토리 블로그를 운영하면서 느꼈던 아쉬움과 깃허브 블로그를 직접 제작하게 된 이유, 개발 과정을 정리합니다."
date: 2026-12-10
publishedAt: "2026-12-10T11:45:00+09:00"
category: "coding"
series: "blog-development"
seriesOrder: 4
tags:
  - "바이브 코딩"
  - "Git"
  - "GitHub"
  - "GitHub Pages"
  - "GitHub Actions"
  - "CI/CD"
  - "서비스 개발"
draft: false
---

<br />
<br />

Astro를 기반으로 블로그의 기본 구조를 만들었다면 다음으로 필요한 것은 다른 사람들도 웹사이트에 접근할 수 있도록 배포하는 작업이다.

로컬 개발 환경에서 정상적으로 동작하는 웹사이트라고 하더라도 외부에서 접근할 수 있는 환경에 배포하지 않으면 실제 서비스를 운영할 수 없다.

이번 프로젝트에서는 초기 운영 비용을 최소화하고 코드와 콘텐츠를 하나의 저장소에서 관리하기 위해 GitHub Pages를 이용했다.

또한 게시글을 추가하거나 UI를 수정할 때마다 배포 작업을 반복하지 않도록 GitHub Actions를 이용해 빌드와 배포 과정을 자동화했다.

## 1. 웹사이트 배포와 호스팅

### 배포(Deployment)

배포는 개발한 소프트웨어나 웹사이트를 실제 사용자가 이용할 수 있는 환경에 반영하는 과정이다.

지금까지는 로컬 개발 환경에서 다음 명령어를 실행해 블로그를 확인했다.

```bash
npm run dev
```

이렇게 실행한 웹사이트는 일반적으로 자신의 컴퓨터에서 개발 및 테스트를 하기 위한 것이다.

실제 서비스를 운영하기 위해서는 다른 사용자가 접근할 수 있는 환경에 웹사이트를 배포해야 한다.

```text
로컬 개발 환경
        ↓
개발 및 테스트
        ↓
빌드
        ↓
호스팅 환경에 배포
        ↓
사용자가 웹사이트에 접근
```

배포는 서비스를 처음 공개할 때만 이루어지는 작업이 아니다.

게시글을 추가하거나 디자인을 변경하고, 새로운 기능을 개발하거나 오류를 수정할 때도 변경된 내용을 실제 서비스에 반영하기 위해 배포가 필요하다.

### 호스팅(Hosting)

호스팅은 웹사이트나 애플리케이션을 인터넷을 통해 제공할 수 있도록 서버 및 관련 인프라를 제공하는 것을 의미한다.

웹사이트의 구조와 기능에 따라 필요한 호스팅 환경도 달라진다.

| 구분 | 정적 웹사이트 호스팅 | 애플리케이션 호스팅 |
| --- | --- | --- |
| 주요 역할 | 미리 생성된 파일 제공 | 서버 애플리케이션 실행 및 응답 처리 |
| 제공 대상 | HTML, CSS, JavaScript, 이미지 등 | 웹 서버, API, 애플리케이션 등 |
| 서버 측 로직 | 별도의 서버 실행 환경이 제공되지 않는 경우가 많음 | 서버 측 로직 실행 가능 |
| 주요 사용 사례 | 블로그, 포트폴리오, 기술 문서 | 커뮤니티, 쇼핑몰, 웹 애플리케이션 |

이번 블로그는 Astro를 이용해 정적 HTML 페이지를 생성하는 방식으로 구성했다.

사용자가 게시글에 접근할 때마다 서버에서 페이지를 생성할 필요가 없으므로 별도의 애플리케이션 서버를 운영하지 않고도 서비스를 제공할 수 있다.

다만 정적 웹사이트라고 해서 모든 인터랙션이 제한되는 것은 아니다.

브라우저에서 JavaScript를 실행하거나 외부 API 및 분석 서비스를 이용하는 기능도 구현할 수 있다.

정적 호스팅의 제약은 주로 자체적인 서버 측 로직을 실행해야 하는 기능에서 발생한다.

## 2. GitHub Pages를 선택한 이유

GitHub Pages는 GitHub 저장소를 기반으로 정적 웹사이트를 호스팅할 수 있는 서비스다.

HTML, CSS, JavaScript 등 웹사이트를 구성하는 파일을 제공하며, Astro와 같은 정적 사이트 생성 도구를 이용해 만든 웹사이트도 배포할 수 있다.

이번 프로젝트에서 GitHub Pages를 선택한 이유는 다음과 같다.

- 공개 저장소를 기반으로 초기 호스팅 비용 없이 운영할 수 있음
- GitHub에서 소스코드와 콘텐츠를 함께 관리할 수 있음
- GitHub Actions를 이용해 빌드 및 배포를 자동화할 수 있음
- 별도의 웹 서버 설치 및 관리가 필요하지 않음
- 기본 도메인과 HTTPS를 이용할 수 있음

개인 기술 블로그를 만들기 위해 서버 구축과 인프라 관리까지 진행하는 것은 현재 프로젝트의 목적에 비해 작업 범위가 커질 수 있다.

GitHub Pages를 이용하면 이러한 작업을 줄이고 블로그의 콘텐츠, UI, 기능 개발에 집중할 수 있다.

### GitHub와 GitHub Pages의 차이

GitHub와 GitHub Pages는 서로 연결되어 있지만 역할이 다르다.

| 구분 | 역할 |
| --- | --- |
| Git | 소스코드의 변경 사항과 버전을 관리하는 도구 |
| GitHub | Git 저장소를 원격으로 관리하고 협업할 수 있는 플랫폼 |
| GitHub Pages | 정적 웹사이트를 인터넷에 제공하는 호스팅 서비스 |
| GitHub Actions | 빌드, 테스트, 배포 등의 작업을 자동화하는 서비스 |

GitHub 저장소에 코드를 업로드하는 것과 해당 코드가 웹사이트로 배포되는 것은 서로 다른 작업이다.

특히 Astro 프로젝트의 경우 `.astro` 파일이나 Markdown 파일 자체를 사용자에게 웹페이지로 제공하는 것이 아니라, 빌드 과정을 통해 생성한 HTML 등의 결과물을 배포해야 한다.

### GitHub Pages의 제약

GitHub Pages는 정적 웹사이트를 제공하는 서비스이므로 자체적인 백엔드 애플리케이션을 실행하는 환경은 제공하지 않는다.

또한 사용량과 상업적 이용에 관한 서비스 정책이 존재한다.

향후 블로그에 광고를 적용하거나 다른 웹서비스를 개발할 때는 필요한 기능과 운영 규모, 호스팅 서비스의 이용 조건을 함께 고려해야 한다.

프로젝트의 목적에 따라 Vercel, Cloudflare Pages 등 다른 호스팅 환경을 선택할 수도 있다.

현재 GitHub Pages를 사용한다고 해서 이후 프로젝트에서도 동일한 호스팅 서비스를 사용해야 하는 것은 아니다.

## 3. GitHub 저장소와 배포 URL 설정

### 저장소(Repository)

저장소는 프로젝트를 구성하는 파일과 변경 이력을 관리하는 공간이다.

현재 블로그 프로젝트는 로컬에서 `personal-tech-blog`라는 디렉터리로 관리하고 있으며, GitHub에서는 `vat.exe`라는 저장소를 사용한다.

```text
로컬 프로젝트
personal-tech-blog/

GitHub 저장소
isnt-that-gxxd/vat.exe
```

GitHub Pages의 기본 URL은 사이트 유형에 따라 달라진다.

| 사이트 유형 | 기본 URL 형식 |
| --- | --- |
| 사용자 및 조직 사이트 | `https://{username}.github.io/` |
| 프로젝트 사이트 | `https://{username}.github.io/{repository}/` |

현재 블로그는 프로젝트 사이트에 해당하므로 저장소 이름이 URL의 하위 경로에 포함된다.

```text
https://isnt-that-gxxd.github.io/vat.exe/
```

이러한 URL 구조는 이후 Astro의 페이지 이동 경로, 이미지 경로, 검색엔진 최적화 설정에도 영향을 준다.

### Astro의 site와 base 설정

현재 프로젝트의 `astro.config.mjs`에는 다음과 같은 설정이 포함되어 있다.

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://isnt-that-gxxd.github.io',
  base: '/vat.exe',

  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
```

배포 URL과 직접 관련된 설정은 `site`와 `base`다.

| 설정 | 역할 |
| --- | --- |
| `site` | 웹사이트의 기준 URL을 정의 |
| `base` | 웹사이트가 제공되는 기본 경로를 정의 |
| `markdown` | Markdown 처리 방식 및 코드 블록 스타일 등 설정 |

현재 블로그의 `site`와 `base`를 기준으로 실제 공개 URL에는 `/vat.exe` 경로가 포함된다.

```text
site
https://isnt-that-gxxd.github.io

base
/vat.exe

공개 URL
https://isnt-that-gxxd.github.io/vat.exe/
```

### Base Path를 고려한 링크 관리

프로젝트 사이트에서 주의해야 하는 부분은 웹사이트 내부에서 사용하는 링크다.

예를 들어 게시글 목록으로 이동하는 링크를 다음과 같이 작성했다고 가정하자.

```html
<a href="/posts/">게시글 목록</a>
```

브라우저는 이 링크를 도메인의 최상위 경로를 기준으로 해석한다.

```text
https://isnt-that-gxxd.github.io/posts/
```

하지만 실제 블로그의 게시글 목록 주소는 다음과 같다.

```text
https://isnt-that-gxxd.github.io/vat.exe/posts/
```

기본 경로가 누락되면 정상적으로 생성된 페이지가 존재하더라도 올바른 위치에 접근하지 못할 수 있다.

현재 블로그에서는 이러한 문제를 줄이기 위해 URL을 처리하는 공통 함수를 사용한다.

```text
src/lib/urls.ts
```

아래 코드는 기본 경로를 처리하는 방식을 설명하기 위한 단순화된 예시다.

```typescript
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  return `${base}${path}`;
}
```

다른 컴포넌트나 페이지에서는 해당 함수를 이용해 링크를 생성할 수 있다.

```astro
<a href={withBase('/posts/')}>게시글 목록</a>
```

```text
입력 경로
/posts/

기본 경로
/vat.exe

생성되는 경로
/vat.exe/posts/
```

이렇게 공통 함수로 URL을 관리하면 모든 페이지에서 `/vat.exe`를 직접 반복해서 작성할 필요가 없다.

나중에 저장소 이름이나 배포 환경이 변경되더라도 URL 처리 방식의 변경 범위를 줄일 수 있다.

## 4. Git을 이용한 변경 사항 관리

블로그를 운영하면서 게시글을 추가하거나 기존 기능을 수정하면 프로젝트의 파일도 계속 변경된다.

Git은 이러한 변경 사항을 기록하고 관리하는 역할을 한다.

### Working Directory, Staging Area, Repository

Git의 기본적인 변경 관리 구조는 다음과 같다.

| 구분 | 역할 |
| --- | --- |
| Working Directory | 현재 작업하고 있는 프로젝트 파일 |
| Staging Area | 다음 커밋에 포함할 변경 사항을 준비하는 영역 |
| Local Repository | 커밋된 변경 이력을 저장하는 로컬 저장소 |
| Remote Repository | GitHub 등에서 관리하는 원격 저장소 |

파일을 수정한다고 해서 해당 변경 사항이 바로 GitHub에 반영되는 것은 아니다.

일반적으로 변경된 파일을 확인한 뒤 필요한 파일을 커밋 대상으로 지정하고, 커밋을 생성한 후 원격 저장소에 반영한다.

```text
파일 수정
   ↓
git add
   ↓
Staging Area
   ↓
git commit
   ↓
Local Repository
   ↓
git push
   ↓
Remote Repository
```

### 주요 Git 명령어

```bash
git status
git diff
git add src/content/posts/blog-dev-04-deploy.md
git commit -m "docs: add blog deployment article"
git push origin main
```

| 명령어 | 역할 |
| --- | --- |
| `git status` | 현재 변경된 파일과 작업 상태 확인 |
| `git diff` | 변경된 코드 및 파일 내용 확인 |
| `git add` | 변경 사항을 커밋 대상으로 지정 |
| `git commit` | 지정한 변경 사항을 하나의 변경 이력으로 기록 |
| `git push` | 로컬 커밋을 원격 저장소에 반영 |

위 명령어는 게시글 하나를 추가하는 작업을 가정한 예시다.

AI 개발 도구를 이용해 작업할 때도 이러한 Git의 기본 구조를 이해하고 있어야 한다.

여러 기능을 동시에 수정하고 있는 상황에서 모든 변경 파일을 무조건 커밋하면 의도하지 않은 기능이나 아직 검증하지 않은 코드가 함께 배포될 수 있기 때문이다.

특히 현재 프로젝트는 `main` 브랜치에 변경 사항이 반영되면 자동으로 배포되는 구조이므로 커밋과 푸시의 범위를 구분하는 것이 중요하다.

### 브랜치(Branch)

브랜치는 기존 코드의 변경 이력을 기반으로 독립적인 작업을 진행할 수 있도록 하는 Git의 기능이다.

현재 블로그에서는 `main` 브랜치를 실제 서비스 배포의 기준으로 사용한다.

개인 프로젝트의 초기 단계에서는 비교적 단순한 방식으로 변경 사항을 관리할 수 있지만, 개발 규모가 커지면 기능별 브랜치를 만들어 작업하거나 Pull Request를 이용해 변경 사항을 검토하는 방식도 활용할 수 있다.

```text
main
  │
  ├── feature/search
  │       └── 게시글 검색 기능 개발
  │
  └── feature/analytics
          └── 사용자 행동 분석 기능 개발
```

위 구조는 기능별 브랜치를 활용하는 방식을 설명하기 위한 예시이며, 현재 블로그에 해당 브랜치가 실제로 존재한다는 의미는 아니다.

중요한 것은 브랜치를 얼마나 많이 만드는지가 아니라 검증되지 않은 변경 사항이 실제 서비스에 영향을 주지 않도록 관리하는 것이다.

## 5. GitHub Actions와 배포 자동화

Astro 프로젝트를 GitHub Pages에 배포하기 위해서는 프로젝트를 빌드하고 생성된 결과물을 호스팅 환경에 반영해야 한다.

게시글을 추가할 때마다 이러한 과정을 수동으로 진행하는 대신 GitHub Actions를 이용해 자동화했다.

### GitHub Actions

GitHub Actions는 GitHub에서 발생하는 특정 이벤트를 기준으로 미리 정의한 작업을 실행할 수 있는 자동화 서비스다.

대표적으로 다음과 같은 작업을 자동화할 수 있다.

- 프로젝트 빌드
- 코드 검사
- 자동화 테스트
- 배포 결과물 생성
- 웹사이트 및 애플리케이션 배포

이번 블로그에서는 `main` 브랜치에 변경 사항이 반영되면 Astro 프로젝트를 빌드하고 GitHub Pages에 배포하도록 구성했다.

### Workflow, Job, Step

GitHub Actions의 작업은 Workflow, Job, Step 등의 단위로 구성된다.

| 구분 | 역할 |
| --- | --- |
| Workflow | 자동화할 작업 전체를 정의 |
| Event | Workflow를 실행하는 조건 |
| Job | Workflow 내부의 작업 단위 |
| Step | Job 내부에서 순차적으로 실행되는 세부 작업 |
| Runner | Job을 실제로 실행하는 컴퓨팅 환경 |
| Action | 재사용할 수 있도록 구성된 자동화 작업 |

Workflow는 YAML 형식의 파일로 작성하며 다음 디렉터리에서 관리한다.

```text
.github/workflows/
```

현재 프로젝트에서는 `deploy.yml` 파일을 사용한다.

```text
.github/
└── workflows/
    └── deploy.yml
```

### 실제 배포 Workflow

현재 블로그에서 사용하는 GitHub Actions 설정은 다음과 같다.

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Check out repository
        uses: actions/checkout@v7

      - name: Build Astro site
        uses: withastro/action@v6

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

위 코드는 글 작성 시점의 실제 프로젝트 설정을 기준으로 한다.

### Workflow 실행 조건

```yaml
on:
  push:
    branches:
      - main
  workflow_dispatch:
```

`push`는 지정된 브랜치에 변경 사항이 반영되었을 때 Workflow를 실행하는 조건이다.

현재 설정에서는 `main` 브랜치에 푸시가 발생하면 배포 작업이 자동으로 실행된다.

`workflow_dispatch`는 GitHub Actions 화면에서 Workflow를 수동으로 실행할 수 있도록 하는 설정이다.

코드 변경 없이 배포 작업을 다시 실행해야 하는 상황에서도 활용할 수 있다.

### 실행 권한 및 동시 실행 관리

```yaml
permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true
```

`permissions`는 Workflow에서 사용하는 GitHub 인증 토큰의 권한을 정의한다.

| 권한 | 역할 |
| --- | --- |
| `contents: read` | 저장소 콘텐츠 읽기 |
| `pages: write` | GitHub Pages 배포 관련 작업 수행 |
| `id-token: write` | OIDC 인증 토큰 발급 요청 허용 |

배포 작업에 필요한 권한을 명시함으로써 Workflow가 해당 작업을 수행할 수 있도록 한다.

`concurrency`는 동시에 실행되는 Workflow를 관리하는 설정이다.

현재 프로젝트에서는 `pages`라는 동일한 그룹에 속한 배포 작업이 새롭게 실행되면 진행 중인 기존 실행을 취소하도록 구성했다.

여러 변경 사항을 짧은 시간 동안 푸시하는 경우 불필요한 배포 작업이 중복으로 실행되는 것을 줄일 수 있다.

### Build Job

```yaml
build:
  runs-on: ubuntu-latest
  steps:
    - name: Check out repository
      uses: actions/checkout@v7

    - name: Build Astro site
      uses: withastro/action@v6
```

Build Job은 GitHub Actions의 실행 환경에서 Astro 프로젝트를 빌드하는 작업이다.

`runs-on: ubuntu-latest`는 GitHub에서 제공하는 Ubuntu 기반 Runner에서 해당 작업을 실행하도록 설정한다.

첫 번째 Step에서는 `actions/checkout`을 이용해 저장소의 파일을 실행 환경으로 가져온다.

두 번째 Step에서는 `withastro/action`을 이용해 프로젝트의 의존성 설치, 빌드 및 GitHub Pages 배포에 필요한 결과물 준비를 처리한다.

```text
GitHub 저장소
      ↓
Runner에 프로젝트 파일 가져오기
      ↓
의존성 설치
      ↓
Astro Build
      ↓
배포 결과물 준비
```

이 과정은 자신의 컴퓨터가 아닌 GitHub Actions의 실행 환경에서 이루어진다.

따라서 변경 사항을 원격 저장소에 반영한 이후에는 로컬 개발 서버를 계속 실행해 두거나 자신의 컴퓨터에서 배포 작업을 수행할 필요가 없다.

### Deploy Job

```yaml
deploy:
  needs: build
  runs-on: ubuntu-latest
  environment:
    name: github-pages
    url: ${{ steps.deployment.outputs.page_url }}
  steps:
    - name: Deploy to GitHub Pages
      id: deployment
      uses: actions/deploy-pages@v5
```

Deploy Job은 빌드 과정에서 준비한 결과물을 GitHub Pages에 배포하는 작업이다.

`needs: build`는 Deploy Job이 Build Job에 의존한다는 의미다.

Build Job이 정상적으로 완료되어야 이후 배포 작업을 진행할 수 있다.

`actions/deploy-pages`는 준비된 배포 결과물을 GitHub Pages에 반영하는 역할을 한다.

`environment`는 배포 대상 환경을 정의하며, 배포 작업의 결과로 제공되는 페이지 URL을 연결할 수 있다.

```text
Build Job
    ↓
빌드 및 배포 결과물 준비
    ↓
Deploy Job
    ↓
GitHub Pages
    ↓
실제 웹사이트
```

### GitHub Pages 배포 방식 설정

GitHub Pages에서 GitHub Actions를 이용한 배포 방식을 사용하려면 저장소의 Pages 설정에서 배포 소스를 구성해야 한다.

```text
GitHub Repository
    → Settings
    → Pages
    → Build and deployment
    → Source
    → GitHub Actions
```

GitHub Pages에는 특정 브랜치의 파일을 배포 소스로 사용하는 방식도 존재한다.

이번 프로젝트에서는 Astro의 빌드 과정이 필요하므로 GitHub Actions를 이용해 빌드 결과물을 생성하고 배포하는 방식을 사용한다.

## 6. CI/CD와 실제 블로그 운영 방식

### CI/CD

GitHub Actions와 같이 개발 및 배포 과정을 자동화하는 작업을 이해할 때 함께 알아둘 개념이 CI/CD다.

CI/CD는 Continuous Integration과 Continuous Delivery 또는 Continuous Deployment를 의미한다.

| 구분 | 의미 | 주요 목적 |
| --- | --- | --- |
| CI | Continuous Integration, 지속적 통합 | 코드 변경 사항의 통합 및 자동화된 검증 |
| CD | Continuous Delivery, 지속적 제공 | 검증된 변경 사항을 언제든 배포할 수 있도록 준비 |
| CD | Continuous Deployment, 지속적 배포 | 검증을 통과한 변경 사항을 자동으로 실제 서비스에 반영 |

세 가지 개념은 서로 연결되어 있지만 동일한 것은 아니다.

CI는 여러 변경 사항이 통합될 때 코드가 정상적으로 동작하는지 지속적으로 검증하는 과정에 초점을 둔다.

Continuous Delivery는 검증된 결과물을 배포 가능한 상태로 유지하고, Continuous Deployment는 검증 이후 실제 서비스에 자동으로 반영하는 것까지 포함한다.

### 현재 프로젝트의 자동화 범위

현재 블로그에서는 `main` 브랜치에 변경 사항을 반영하면 빌드와 배포가 자동으로 이루어진다.

```text
VS Code / Codex
        ↓
코드 및 콘텐츠 수정
        ↓
로컬 환경에서 확인
        ↓
Git Commit
        ↓
Git Push
        ↓
GitHub main 브랜치
        ↓
GitHub Actions
        ↓
Astro Build
        ↓
GitHub Pages Deploy
        ↓
실제 블로그 반영
```

별도의 테스트 코드나 코드 검토 절차를 포함한 완전한 CI/CD 환경을 구축한 것은 아니다.

현재 Workflow의 핵심은 빌드 과정에서 발생하는 오류를 확인하고, 빌드에 성공한 결과물을 실제 웹사이트에 자동으로 배포하는 것이다.

빌드가 성공한다고 해서 모든 기능이 정상적으로 동작하는 것은 아니므로 UI 및 사용자 인터랙션에 관한 검증은 별도로 필요하다.

### 새로운 게시글을 발행하는 과정

현재 블로그는 Markdown 파일을 기반으로 게시글을 관리하고 있다.

따라서 새로운 게시글을 발행하는 과정도 일반적인 코드 변경 및 배포 과정과 연결된다.

1. `src/content/posts/`에 Markdown 파일 작성
2. Frontmatter 및 콘텐츠 형식 확인
3. 로컬 환경에서 게시글 화면 확인
4. 발행할 게시글의 `draft` 값을 false로 변경
5. 프로젝트 빌드 및 결과 확인
6. 변경 사항 커밋 및 푸시
7. GitHub Actions 실행 결과 확인
8. 실제 공개 URL에서 게시글 확인

게시글을 발행하기 위해 별도의 HTML 파일을 만들거나 관리자 페이지에서 데이터를 직접 등록할 필요는 없다.

Markdown 콘텐츠를 수정한 뒤 배포하면 Astro가 새로운 콘텐츠를 기준으로 게시글 상세 페이지와 관련 목록을 다시 생성한다.

이러한 방식은 일반적인 CMS를 사용하는 블로그의 콘텐츠 발행 방식과 다르다.

| 구분 | CMS 기반 블로그 | 현재 Astro 블로그 |
| --- | --- | --- |
| 콘텐츠 작성 | 관리자 페이지 또는 에디터 | Markdown 파일 |
| 콘텐츠 관리 | CMS의 데이터 관리 기능 | Git 저장소 |
| 페이지 제공 | 플랫폼의 구현 방식에 따름 | 빌드 시 정적 페이지 생성 |
| 변경 이력 | 플랫폼의 버전 관리 기능에 따름 | Git 커밋 |
| 발행 방식 | 관리자 페이지에서 발행 | 빌드 및 배포 |

현재 구조에서는 콘텐츠 발행에도 빌드와 배포가 필요하지만 게시글의 변경 이력을 코드와 함께 관리할 수 있다는 장점이 있다.

## 7. 배포 결과 검증과 변경 사항 관리

### GitHub Actions 실행 결과 확인

GitHub 저장소의 Actions 메뉴에서는 Workflow 실행 결과를 확인할 수 있다.

```text
GitHub Repository
    → Actions
    → Deploy to GitHub Pages
```

Workflow가 실행되면 각 Job과 Step의 진행 상태 및 실행 로그를 확인할 수 있다.

배포에 실패했다면 먼저 Build Job과 Deploy Job 중 어느 단계에서 문제가 발생했는지 확인해야 한다.

| 실패 단계 | 확인할 내용 |
| --- | --- |
| 저장소 Checkout | 저장소 접근 권한 및 파일 상태 |
| 의존성 설치 | 패키지 설정 및 버전 호환성 |
| Astro Build | 콘텐츠 스키마, 파일 참조, 코드 오류 |
| Deploy | GitHub Pages 설정, 권한 및 배포 결과물 |
| 배포 완료 이후 | 실제 URL, 리소스 경로, 브라우저 실행 오류 |

오류가 발생했을 때는 무조건 코드를 다시 작성하거나 이전 버전으로 돌리기보다 로그를 통해 문제가 발생한 영역을 구분하는 것이 중요하다.

### 실제 공개 환경 확인

GitHub Actions의 배포 작업이 성공했다고 해서 웹사이트의 모든 기능이 정상적으로 동작한다고 판단할 수는 없다.

로컬 환경에서는 정상적으로 표시되지만 실제 호스팅 환경에서는 리소스 경로나 URL 처리 방식 때문에 문제가 발생할 수 있다.

따라서 배포 이후에는 실제 공개 URL에 접근해 다음과 같은 항목을 확인해야 한다.

- 홈페이지 및 주요 페이지 접근
- 게시글 목록과 상세 페이지 이동
- 새로 추가하거나 수정한 콘텐츠 표시
- 이미지, 폰트, CSS 및 JavaScript 로딩
- 데스크톱 및 모바일 UI
- 내부 링크와 외부 링크
- 브라우저 콘솔 및 네트워크 오류

특히 현재 블로그처럼 도메인의 하위 경로에 배포하는 프로젝트에서는 내부 링크와 정적 리소스가 올바른 기본 경로를 사용하고 있는지 확인하는 것이 중요하다.

### 변경 이력과 이전 버전 복구

Git을 사용하면 프로젝트의 변경 사항을 커밋 단위로 확인할 수 있다.

```bash
git log --oneline
```

위 명령어를 이용해 커밋 목록을 확인할 수 있다.

특정 변경 사항으로 인해 문제가 발생했다면 해당 커밋을 확인하고 필요한 부분을 수정하거나 이전 변경 사항을 되돌리는 작업을 진행할 수 있다.

```bash
git revert <commit-hash>
```

`git revert`는 지정한 커밋의 변경 사항을 반대로 적용하는 새로운 커밋을 생성하는 명령어다.

이미 원격 저장소에 반영된 변경 사항의 이력을 유지하면서 문제가 발생한 변경을 취소할 때 활용할 수 있다.

현재 블로그처럼 `main` 브랜치를 기준으로 자동 배포가 이루어지는 구조에서는 복구한 내용을 다시 푸시하면 변경된 상태를 기준으로 빌드와 배포를 진행할 수 있다.

다만 모든 오류를 특정 커밋의 취소만으로 해결할 수 있는 것은 아니다.

외부 서비스의 설정이나 호스팅 환경, 이미 수집된 사용자 데이터 등은 Git의 변경 이력과 별도로 관리될 수 있기 때문이다.

<br />
<br />

GitHub Pages와 GitHub Actions를 이용해 개발한 블로그를 실제 인터넷 환경에 배포할 수 있는 구조를 구성했다.

이제 로컬에서 게시글을 추가하거나 UI를 변경한 뒤 GitHub에 반영하면 자동으로 빌드와 배포가 이루어진다.

바이브 코딩을 활용하면 이러한 설정 파일과 배포 환경도 AI의 도움을 받아 구성할 수 있다.

다만 코드가 작성되는 것과 실제 서비스에 반영되는 것은 서로 다른 과정이다.

어떤 파일이 변경되었는지, 어떤 조건에서 배포가 실행되는지, 빌드와 배포가 정상적으로 완료되었는지 확인할 수 있어야 서비스 운영 과정에서 발생하는 문제에도 대응할 수 있다.

웹사이트를 배포한 이후에는 단순히 페이지를 구현하는 것뿐 아니라 실제로 제공할 콘텐츠와 사용자의 탐색 경험을 어떻게 구성할 것인지도 중요해졌다.

다음 제작일지에서는 블로그의 정보 구조를 개편하고 Knowledge와 Projects를 중심으로 콘텐츠 관리 방식을 변경한 과정을 정리할 예정이다.

## 참고 자료

- [Astro - Deploy your Astro Site to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub Pages - About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub Pages - GitHub Pages Limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Actions - Understanding GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)
- [GitHub Actions - Workflow Syntax](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
- [Git - Reference](https://git-scm.com/docs)

<br />
<br />
<br />

*본 자료는 학습 내용 이해를 돕기 위해 AI(예: ChatGPT, Gemini 등)의 요약 및 정리 기능을 활용하여 작성되었습니다.*
