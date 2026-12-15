# 나를 소개하는 웹페이지

순수 HTML, CSS, JavaScript로 제작한 반응형 개인 포트폴리오입니다.

## 프로젝트 소개
교육·입학 업무 경험과 AI/SW 학습 여정을 소개하고, GitHub 공개 저장소를 API로 불러옵니다.

## 사용 기술
- HTML5 시맨틱 태그
- CSS3 변수, Flexbox, Grid, 미디어 쿼리
- Vanilla JavaScript (DOM, EventListener, Fetch, async/await)
- GitHub REST API
- GitHub Pages

## 폴더 구조
```text
mission1_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.svg
├── screenshots/
└── README.md
```

## 실행 방법
1. VS Code에서 이 폴더를 엽니다.
2. VS Code 확장 프로그램에서 Live Server를 설치합니다.
3. `index.html`을 마우스 오른쪽 버튼으로 클릭하고 `Open with Live Server`를 선택합니다.

## 개인 정보 수정
- `index.html`: 이름, 소개, 학력·경력·역량 설명, 연락 문구 수정
- `js/main.js`: `githubUsername` 값을 본인의 GitHub 아이디로 변경
- `index.html`: GitHub 프로필 링크도 같은 아이디로 수정

현재 GitHub 아이디는 `yiel12`로 설정되어 있습니다.

## 구현 기능 및 기준
- 모바일 메뉴: 메뉴 버튼 클릭 시 `active` 클래스로 열고 닫음
- 부드러운 스크롤: CSS `scroll-behavior: smooth`
- 스크롤 탑 버튼: `window.scrollY >= 300`일 때 표시
- 헤더 배경 변경: `window.scrollY >= 60`일 때 적용
- 스크롤 등장 애니메이션: Intersection Observer `threshold: 0.2`
- 다크 모드: `data-theme="dark"`와 localStorage(`portfolio-theme`) 사용
- GitHub API: `https://api.github.com/users/yiel12/repos` 호출
- 문의 폼: 이름/이메일/메시지 필수값 및 이메일 형식 검사
- 폼은 미션 요구에 맞춘 프론트엔드 검증 데모이며 실제 이메일은 전송하지 않음

## GitHub Pages 배포
1. GitHub에서 새 Public 저장소를 생성합니다. 예: `my-portfolio`
2. 이 프로젝트 폴더 안의 파일과 폴더를 저장소 최상위에 업로드합니다.
3. 저장소의 `Settings` → `Pages`로 이동합니다.
4. `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, folder는 `/ (root)`로 선택하고 Save를 누릅니다.
6. 배포가 완료되면 표시되는 URL을 README의 배포 URL 항목에 기록합니다.

## 배포 URL
https://yiel12.github.io/mission1-portfolio

## 제출 전 확인
- [ ] 데스크톱 화면 확인
- [ ] 모바일 화면 확인
- [ ] 다크 모드 및 새로고침 후 유지 확인
- [ ] GitHub 프로젝트 목록 표시 확인
- [ ] API 에러 및 재시도 버튼 확인
- [ ] 문의 폼 빈 값/잘못된 이메일 검사 확인
- [ ] GitHub Pages 배포 URL 접속 확인
- [ ] 데스크톱/모바일/다크모드 스크린샷 추가
