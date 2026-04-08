# 개인 전시회 웹사이트 커스터마이징 가이드

## 폴더 구조

```
web/
├── index.html      ← 메인 페이지
├── style.css       ← 스타일
├── script.js       ← 인터랙션
├── works/          ← 작품 이미지 폴더
│   ├── work-01.jpg
│   ├── work-02.jpg
│   └── ...
└── about/
    └── profile.jpg ← 프로필 사진
```

---

## 필수 수정 항목 (index.html)

| 항목 | 위치 | 예시 |
|------|------|------|
| 사이트 제목 | `<title>` 태그 | `<title>홍길동 — Exhibition</title>` |
| 작가 이름 | `hero-title` | 원하는 이름으로 교체 |
| 한 줄 소개 | `hero-subtitle` | 작업 방향 한 문장 |
| 이메일 | `contact-email` `href` 속성 | `mailto:me@example.com` |
| SNS 링크 | `contact-links` 안의 `href` | 실제 URL로 교체 |
| 저작권 | `<footer>` | 이름 교체 |

---

## 작품 추가하기

### 1. 이미지 파일 넣기
`works/` 폴더에 이미지를 넣으세요.  
권장: `work-01.jpg`, `work-02.jpg` ... (가로 1200px 이상)

### 2. HTML에 카드 추가
`index.html`의 갤러리 그리드 안에 아래 블록을 복붙하고 수정:

```html
<div class="gallery-item" data-category="design" data-index="6">
  <div class="gallery-thumb">
    <img src="works/work-07.jpg" alt="작품 제목" onerror="this.parentElement.classList.add('no-img')" />
    <div class="gallery-placeholder"><span>07</span></div>
    <div class="gallery-overlay">
      <p class="overlay-label">Design</p>
      <h3 class="overlay-title">작품 제목</h3>
      <span class="overlay-icon">↗</span>
    </div>
  </div>
  <div class="gallery-info">
    <h3>작품 제목</h3>
    <p>디자인 · 2026</p>
  </div>
</div>
```

- `data-category`: `design` / `illustration` / `photo` 중 하나 (또는 새 카테고리)
- `data-index`: 기존 번호 다음 숫자
- 새 카테고리 추가 시 filter-bar에 버튼도 추가하면 됨

---

## 카테고리 추가

`index.html` filter-bar 섹션에 버튼 추가:
```html
<button class="filter-btn" data-filter="video">영상</button>
```

---

## 색상 변경 (style.css 최상단)

```css
:root {
  --accent: #c8a96e;  /* 포인트 색상 (골드) → 원하는 색으로 변경 */
}
```

---

## 배포 방법 (무료)

### A. Netlify (가장 쉬움, 드래그 앤 드롭)
1. [netlify.com](https://netlify.com) 회원가입
2. "Sites" → "Add new site" → "Deploy manually"
3. `web` 폴더 전체를 드래그 → 바로 배포 완료
4. 무료 도메인: `your-name.netlify.app`

### B. GitHub Pages
1. GitHub에 새 레포 생성 후 파일 업로드
2. Settings → Pages → Branch: main → Save
3. 도메인: `username.github.io/repo-name`

### C. Vercel
1. [vercel.com](https://vercel.com) 회원가입 → GitHub 연결
2. 레포 선택 → Deploy → 완료
3. 도메인: `project.vercel.app`

---

## 커스텀 도메인 연결
배포 후 설정 → Custom domain에서 구매한 도메인을 연결할 수 있습니다.
