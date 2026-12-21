---
title: "[05] 블로그 정보 구조 개편과 콘텐츠 관리"
description: "티스토리 블로그를 운영하면서 느꼈던 아쉬움과 깃허브 블로그를 직접 제작하게 된 이유, 개발 과정을 정리합니다."
date: 2026-12-21
publishedAt: "2026-12-21T09:22:00+09:00"
category: "coding"
series: "blog-development"
seriesOrder: 5
tags:
  - "바이브 코딩"
  - "Astro"
  - "정보 구조"
  - "Markdown"
  - "콘텐츠 관리"
  - "서비스 개발"
draft: false
---

<br />
<br />

GitHub Pages를 통해 블로그를 배포한 이후에는 실제로 제공할 콘텐츠와 사용자의 탐색 방식을 정리하는 작업을 진행했다.

초기에는 게시글을 작성하고 카테고리별로 분류하는 일반적인 기술 블로그로 구성했다. 그러나 AI와 개발에 관한 학습 기록뿐만 아니라 직접 제작한 서비스와 개발 과정도 함께 다룰 수 있도록 정보 구조를 개편했다.

이번 제작일지에서는 Knowledge와 Projects를 중심으로 블로그의 정보 구조를 변경하고, Astro의 콘텐츠 컬렉션을 이용해 서로 다른 유형의 콘텐츠를 관리한 과정을 정리한다.

## 1. 블로그의 정보 구조 개편

### 정보 구조(Information Architecture)

정보 구조(IA)는 서비스에서 제공하는 정보를 어떤 기준으로 분류하고, 사용자가 필요한 정보에 어떻게 접근하도록 구성할 것인지 정의하는 것이다.

웹사이트의 메뉴를 배치하는 것뿐만 아니라 콘텐츠 간의 관계, 분류 체계, 탐색 경로, 페이지 계층 등을 함께 고려해야 한다.

기존 블로그는 다음과 같이 카테고리를 전역 메뉴에 직접 배치하는 구조였다.

```text
Home
Learn AI
Vibe Coding
Projects
Product Design
```

Learn AI와 Vibe Coding은 지식을 학습하고 기록하는 영역이지만, Projects는 직접 제작한 서비스의 결과물을 소개하는 영역이다.

서로 다른 목적의 콘텐츠를 동일한 카테고리 체계로 관리하면 게시글의 주제에 따라 분류하는 것과 콘텐츠 자체의 유형을 구분하는 것이 혼재될 수 있다.

이를 구분하기 위해 상위 메뉴를 다음과 같이 변경했다.

```text
Home
Knowledge
├── Learn AI
├── Coding
└── Design
Projects
└── 통 속의 뇌
```

| 메뉴 | 역할 |
| --- | --- |
| Home | 블로그의 시작 페이지 |
| Knowledge | AI, 개발, 디자인과 관련된 학습 및 개발 기록 |
| Projects | 직접 제작한 프로젝트와 결과물 소개 |

기존 Vibe Coding은 Coding으로, Product Design은 Design으로 변경하고 Knowledge 아래에 배치했다.

Projects는 게시글 카테고리에서 분리하고 독립적인 메뉴로 구성했다.

이렇게 하면 새로운 학습 주제가 추가되더라도 전역 메뉴를 계속 늘리지 않고 Knowledge 내부의 분류 체계를 확장할 수 있다. 새로운 서비스를 제작한 경우에는 Projects에 별도의 프로젝트를 추가할 수 있다.

## 2. Knowledge와 Projects의 콘텐츠 모델 분리

정보 구조를 변경하면서 화면의 메뉴뿐만 아니라 콘텐츠를 관리하는 데이터 구조도 함께 변경했다.

콘텐츠 모델(Content Model)은 특정 유형의 콘텐츠가 어떤 정보를 포함하고, 각각의 정보가 어떤 형태로 관리되는지 정의한 구조다.

일반적인 게시글과 프로젝트 소개 페이지는 모두 Markdown으로 작성할 수 있지만 필요한 데이터는 서로 다르다.

| 구분 | Knowledge | Projects |
| --- | --- | --- |
| 콘텐츠 목적 | 학습 내용과 개발 과정 기록 | 제작한 서비스 및 결과물 소개 |
| 주요 정보 | 제목, 설명, 작성일, 카테고리, 태그 | 제목, 설명, 공개일, 프로젝트 상태, 사용 기술 |
| 콘텐츠 간 관계 | 카테고리, 시리즈 | 관련 제작일지 시리즈 |
| 주요 탐색 단위 | 개별 게시글 | 개별 프로젝트 |

예를 들어 블로그 제작일지는 개발 과정에 관한 게시글이므로 Knowledge의 Coding 카테고리에 속한다.

반면 현재 제작하고 있는 블로그인 '통 속의 뇌' 자체는 Projects에 별도의 프로젝트로 등록했다.

프로젝트 소개 페이지에서는 제작 목적, 주요 기능, 구현 결과뿐만 아니라 사용 기술, 배포 사이트와 GitHub 저장소 등의 정보도 제공할 수 있도록 구성했다.

프로젝트 소개와 개발 과정은 서로 연결되지만 각각 다른 역할을 담당한다.

## 3. Astro 콘텐츠 컬렉션(Content Collections)

### 콘텐츠 컬렉션의 분리

03편에서는 Markdown 게시글을 Astro 콘텐츠 컬렉션으로 관리하는 기본 구조를 만들었다.

이번 개편에서는 기존 `posts` 컬렉션을 `knowledge`로 변경하고, 프로젝트를 관리하기 위한 `projects` 컬렉션을 추가했다.

실제 Markdown 파일을 저장하는 경로는 다음과 같다.

```text
src/
├── content.config.ts
├── content/
│   ├── posts/
│   │   ├── ai-generative-ai-llm-basics.md
│   │   ├── blog-dev-01-requirements.md
│   │   └── ...
│   └── projects/
│       └── vat-exe.md
└── lib/
    ├── categories.ts
    ├── posts.ts
    ├── projects.ts
    └── series.ts
```

기존 게시글은 `src/content/posts/`에 그대로 유지하고 컬렉션의 논리적인 이름만 `knowledge`로 변경했다.

프로젝트 콘텐츠는 `src/content/projects/`에서 별도로 관리한다.

### 스키마(Schema)를 이용한 데이터 검증

콘텐츠 컬렉션은 Markdown 파일을 불러오는 것뿐만 아니라 콘텐츠에 포함된 데이터의 구조를 정의하고 검증하는 데에도 사용된다.

스키마는 데이터에 필요한 항목, 자료형, 필수 여부 등 데이터가 충족해야 하는 규칙을 정의한 것이다.

실제 프로젝트에서는 `src/content.config.ts`에 각 컬렉션의 스키마를 정의했다.

| 항목 | Knowledge | Projects |
| --- | --- | --- |
| title, description | 필수 | 필수 |
| date | 필수 | 사용하지 않음 |
| publishedAt | 선택 | 사용하지 않음 |
| category | 필수 | 사용하지 않음 |
| series, seriesOrder | 함께 지정 | 사용하지 않음 |
| launchedAt | 사용하지 않음 | 선택 |
| status, techStack, links | 사용하지 않음 | 필수 |
| relatedSeries | 사용하지 않음 | 선택 |
| draft | 기본값 false | 기본값 false |

예를 들어 존재하지 않는 카테고리를 입력하거나 프로젝트의 필수 항목을 누락하면 데이터 검증 과정에서 문제를 발견할 수 있다.

이러한 검증은 콘텐츠가 많아지거나 AI를 이용해 Markdown 파일을 반복적으로 생성하는 경우에도 관리 규칙을 일관되게 유지하는 데 도움이 된다.

## 4. Frontmatter와 콘텐츠 분류 체계

### Frontmatter

Frontmatter는 Markdown 파일의 시작 부분에 작성하는 메타데이터 영역이다.

게시글 본문과 별도로 제목, 작성일, 카테고리, 태그 등 콘텐츠를 분류하고 화면에 표시하는 데 필요한 정보를 관리한다.

다음은 이번 제작일지와 같은 Knowledge 게시글의 Frontmatter 예시다.

```yaml
---
title: "[05] 블로그 정보 구조 개편과 콘텐츠 관리"
description: "게시글 설명"
date: 2026-12-21
category: "coding"
series: "blog-development"
seriesOrder: 5
tags:
  - "Astro"
  - "정보 구조"
draft: false
---
```

실제로 화면에 표시되는 카테고리 이름은 Coding이지만 Markdown에는 `coding`이라는 식별자를 입력한다.

카테고리의 표시 이름과 식별자(Slug)는 `src/lib/categories.ts`에서 일관되게 관리한다.

| 화면 표시 이름 | Slug |
| --- | --- |
| Learn AI | learn-ai |
| Coding | coding |
| Design | design |

### 카테고리, 태그, 시리즈의 차이

콘텐츠를 분류하는 기준은 하나만 존재하는 것이 아니다.

| 구분 | 역할 | 예시 |
| --- | --- | --- |
| 카테고리(Category) | 게시글의 상위 주제 분류 | Coding |
| 태그(Tag) | 게시글에 포함된 세부 주제나 키워드 | Astro, GitHub, Markdown |
| 시리즈(Series) | 서로 연결된 게시글을 하나의 연속적인 콘텐츠로 구성 | 블로그 제작일지 |

카테고리는 게시글이 속할 상위 영역을 정의하고, 태그는 하나의 게시글에 포함된 여러 주제를 표현한다.

시리즈는 개별 글의 주제만으로 설명하기 어려운 콘텐츠 간 관계와 순서를 관리하기 위해 사용한다.

예를 들어 GitHub Pages 배포에 관한 글은 Coding에 속하면서 GitHub Pages라는 태그를 가질 수 있으며, 동시에 블로그 제작일지의 04편이 될 수 있다.

## 5. 시리즈 관리와 프로젝트 연결

### 시리즈의 데이터 구조

AI 기초 학습 글과 블로그 제작일지는 각각 여러 편으로 이어지는 콘텐츠다.

게시글 제목에 번호를 붙이는 것만으로도 순서를 표현할 수 있지만, 시스템에서 동일한 시리즈에 속한 게시글을 구분하거나 지정된 순서대로 정렬하려면 별도의 데이터가 필요하다.

이번 개편에서는 `src/lib/series.ts`를 추가해 시리즈를 정의하고 각 게시글에 다음 두 항목을 추가했다.

```yaml
series: "blog-development"
seriesOrder: 5
```

- `series`: 게시글이 속하는 시리즈의 식별자
- `seriesOrder`: 해당 시리즈 내 게시글의 순서

현재 정의한 시리즈는 AI 기초(`ai-basics`)와 블로그 제작일지(`blog-development`)다.

스키마에서는 두 항목을 함께 지정하도록 검증하며, 게시글을 가져오는 과정에서도 동일한 시리즈에 같은 순번이 중복되지 않도록 확인한다.

시리즈별 콘텐츠를 조회하는 함수인 `getSeriesPosts()`는 해당 시리즈의 게시글을 필터링한 뒤 `seriesOrder`를 기준으로 정렬한다.

이를 통해 작성일과 별개로 시리즈의 순서를 데이터로 관리할 수 있다.

### Projects와 Knowledge 연결

프로젝트 소개 페이지에는 해당 프로젝트와 관련된 제작일지를 연결할 수 있도록 `relatedSeries` 항목을 추가했다.

현재 블로그 프로젝트를 정의하는 `src/content/projects/vat-exe.md`의 Frontmatter 중 일부는 다음과 같다.

```yaml
title: 통 속의 뇌
status: live
techStack: [Astro, TypeScript, Markdown, GitHub Pages]
relatedSeries: blog-development
featured: true
draft: false
```

프로젝트 상세 페이지는 `relatedSeries` 값과 일치하는 공개 게시글을 가져와 관련 제작일지 목록을 구성한다.

```text
Projects
└── 통 속의 뇌
    ├── 제작 목적 및 구현 결과
    ├── 사용 기술 및 프로젝트 링크
    └── 블로그 제작일지
        ├── 01편
        ├── 02편
        ├── 03편
        └── ...
```

프로젝트 소개 페이지에 각 게시글의 링크를 직접 작성해 관리하는 대신, 게시글과 프로젝트의 관계를 메타데이터로 정의한 것이다.

따라서 같은 시리즈에 속하는 새 게시글이 추가되면 다음 빌드에서 프로젝트의 관련 게시글 목록에도 반영된다.

## 6. 페이지 구조와 기존 URL 관리

정보 구조가 변경되면 사용자의 탐색 경로뿐만 아니라 웹사이트 내부의 URL과 페이지 생성 방식에도 영향을 준다.

개편 후 주요 페이지 경로는 다음과 같이 구성했다.

| 페이지 | URL 경로 |
| --- | --- |
| Knowledge 개요 | /knowledge/ |
| Knowledge 카테고리 | /knowledge/[slug]/ |
| 모든 게시글 | /posts/ |
| 개별 게시글 | /posts/[slug]/ |
| Projects 개요 | /projects/ |
| 프로젝트 상세 | /projects/[slug]/ |

위 경로는 사이트 내부 기준이며 GitHub Pages 배포 시에는 프로젝트의 Base 경로가 함께 적용된다.

Astro의 동적 라우팅(Dynamic Routing)을 이용하면 각 게시글이나 프로젝트마다 별도의 Astro 페이지 파일을 만들지 않고도 콘텐츠 데이터를 기준으로 상세 페이지를 생성할 수 있다.

예를 들어 `src/pages/projects/[slug].astro`에서는 공개 프로젝트를 조회하고 `getStaticPaths()`를 통해 프로젝트별 상세 페이지를 생성한다.

### 기존 경로와 호환성

기존 카테고리 페이지는 `/category/[slug]/` 경로를 사용했다.

정보 구조를 개편하는 과정에서 이 경로를 단순히 삭제하면 이전에 공유된 링크나 북마크로 접근한 사용자가 페이지를 찾지 못할 수 있다.

이를 방지하기 위해 기존 카테고리 경로에서 새로운 페이지로 이동하도록 구성했다.

| 기존 경로 | 새로운 경로 |
| --- | --- |
| /category/learn-ai/ | /knowledge/learn-ai/ |
| /category/vibe-coding/ | /knowledge/coding/ |
| /category/product-design/ | /knowledge/design/ |
| /category/projects/ | /projects/ |

GitHub Pages는 정적 호스팅 환경이므로 이번 프로젝트에서는 기존 경로에 HTML 페이지를 생성하고 JavaScript의 `location.replace()`를 이용해 새로운 경로로 이동하도록 구현했다. JavaScript를 사용할 수 없는 경우를 위한 대체 이동 방식과 링크도 포함했다.

이는 서버에서 HTTP 301 응답을 반환하는 방식과는 다르다.

기존 개별 게시글의 URL인 `/posts/[slug]/`는 유지했다. 콘텐츠의 상위 분류가 변경되더라도 게시글 자체의 주소까지 변경할 필요는 없기 때문이다.

## 7. 콘텐츠 작성과 운영 방식

정보 구조 개편 이후에도 콘텐츠 작성 방식은 기존과 동일하게 Markdown을 사용한다.

다만 콘텐츠의 목적에 따라 저장하는 위치와 메타데이터가 달라진다.

```text
Markdown 콘텐츠 작성
        ↓
Knowledge 또는 Projects 컬렉션에서 불러오기
        ↓
스키마 검증 및 공개 콘텐츠 조회
        ↓
카테고리 · 시리즈 · 프로젝트 관계에 따라 페이지 생성
        ↓
GitHub Actions 빌드 및 GitHub Pages 배포
```

새로운 학습 글이나 개발 기록을 게시할 때는 기존 게시글의 Frontmatter 형식에 맞춰 `src/content/posts/`에 Markdown 파일을 추가한다.

아직 공개하지 않을 콘텐츠는 `draft: true`로 설정할 수 있다. 공개 콘텐츠를 조회하는 과정에서 초안은 제외되므로 일반 게시글 목록, 공개 상세 페이지와 Sitemap에 반영되지 않는다.

다만 공개 GitHub 저장소에 초안 파일을 올리면 소스 자체는 열람할 수 있으므로, draft 설정을 비공개 저장이나 접근 권한 관리와 동일하게 생각해서는 안 된다.

콘텐츠의 데이터와 화면 구현을 분리하면 게시글을 작성할 때마다 메뉴, 목록, 상세 페이지를 직접 수정할 필요가 줄어든다.

AI를 이용해 콘텐츠를 작성하거나 개발을 진행할 때도 필요한 메타데이터와 콘텐츠 간 관계를 명확히 전달할 수 있다.

<br />
<br />

이번 개편에서는 학습 기록과 프로젝트를 분리하고, 각 콘텐츠의 목적에 따라 데이터 구조를 정의했다.

단순히 메뉴 이름을 변경하는 작업이 아니라 정보 구조와 콘텐츠 모델, 데이터 관리 규칙, 페이지 경로를 함께 변경한 것이다.

이제 개발 과정은 Knowledge에 게시글로 기록하고, 실제 결과물은 Projects에 등록하며, 관련 제작일지를 연결하는 방식으로 블로그를 운영할 수 있다.

다음 제작일지에서는 이러한 정보 구조를 바탕으로 사용자의 탐색 경험과 가독성을 개선하기 위해 진행한 블로그 UI 설계 및 개선 과정을 정리할 예정이다.

## 참고 자료

- [블로그 정보 구조 개편 커밋](https://github.com/jiaaahnhwang/vat.exe/commit/5d4f1c1331bbda21b6b6254490c153629cc74789)
- [Astro 콘텐츠 컬렉션 설정](https://github.com/jiaaahnhwang/vat.exe/blob/main/src/content.config.ts)
- [카테고리 관리](https://github.com/jiaaahnhwang/vat.exe/blob/main/src/lib/categories.ts)
- [시리즈 및 게시글 관리](https://github.com/jiaaahnhwang/vat.exe/blob/main/src/lib/posts.ts)

<br />
<br />
<br />

*본 자료는 학습 내용 이해를 돕기 위해 AI(예: ChatGPT, Gemini 등)의 요약 및 정리 기능을 활용하여 작성되었습니다.*