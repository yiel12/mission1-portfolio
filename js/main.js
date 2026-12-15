// 이 파일은 웹페이지의 이벤트와 화면 업데이트를 담당합니다.
const githubUsername = "yiel12";
const projectGrid = document.querySelector("#projects-grid");
const projectStatus = document.querySelector("#project-status");
const retryButton = document.querySelector("#retry-projects");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const themeToggle = document.querySelector(".theme-toggle");
const backToTop = document.querySelector("#back-to-top");
const siteHeader = document.querySelector(".site-header");

// 1. 모바일 메뉴: 클릭 이벤트 -> active 상태 변경 -> 메뉴 표시
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. 다크 모드: 테마 상태 변경 -> data-theme 변경 -> CSS 변수로 화면 변경
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.querySelector(".theme-icon").textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  if (nextTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.querySelector(".theme-icon").textContent = "☀";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.querySelector(".theme-icon").textContent = "☾";
  }
  localStorage.setItem("portfolio-theme", nextTheme);
});

// 3. 스크롤: 헤더 스타일, 맨 위로 버튼 상태 업데이트
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;
  siteHeader.classList.toggle("scrolled", scrollPosition >= 60);
  backToTop.classList.toggle("visible", scrollPosition >= 300);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 4. 스크롤 애니메이션: 화면에 20% 이상 보이면 reveal 상태 변경
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// 5. GitHub API: 로딩 -> 성공/빈 데이터/에러 상태로 화면 렌더링
const renderProjects = (repositories) => {
  const cards = repositories
    .filter((repo) => !repo.fork)
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 9)
    .map(({ name, description, html_url, stargazers_count, language, updated_at }) => `
      <article class="project-card">
        <div class="project-top"><span>GITHUB REPOSITORY</span><span>↗</span></div>
        <h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(description || "프로젝트 설명이 등록되지 않았습니다.")}</p>
        <div class="project-meta">
          <span>${escapeHTML(language || "언어 미지정")} · ★ ${stargazers_count}</span>
          <a href="${html_url}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a>
        </div>
      </article>
    `);
  projectGrid.innerHTML = cards.join("");
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[character]));

const loadProjects = async () => {
  projectGrid.innerHTML = "";
  retryButton.hidden = true;
  projectStatus.hidden = false;
  projectStatus.innerHTML = '<span class="loader"></span><span>GitHub 프로젝트를 불러오는 중입니다...</span>';

  try {
    const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`);
    if (!response.ok) {
      throw new Error(`GitHub API 응답 오류: ${response.status}`);
    }
    const repositories = await response.json();
    const ownRepositories = repositories.filter((repo) => !repo.fork);

    projectStatus.hidden = true;
    if (ownRepositories.length === 0) {
      projectStatus.innerHTML = '<p class="empty-state">표시할 프로젝트가 없습니다.</p>';
      projectStatus.hidden = false;
      return;
    }
    renderProjects(ownRepositories);
  } catch (error) {
    console.error(error);
    projectStatus.innerHTML = '<p class="error-state">프로젝트를 불러올 수 없습니다. GitHub 사용자 이름이나 네트워크 상태를 확인해 주세요.</p>';
    retryButton.hidden = false;
  }
};

retryButton.addEventListener("click", loadProjects);
loadProjects();

// 6. 문의 폼: 입력/제출 이벤트 -> 유효성 상태 -> 오류/성공 메시지 렌더링
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  message: document.querySelector("#message")
};
const errors = {
  name: document.querySelector("#name-error"),
  email: document.querySelector("#email-error"),
  message: document.querySelector("#message-error")
};

const validateField = (fieldName) => {
  const value = fields[fieldName].value.trim();
  let message = "";
  if (!value) {
    message = "필수 입력 항목입니다.";
  } else if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = "올바른 이메일 형식으로 입력해 주세요.";
  } else if (fieldName === "message" && value.length < 5) {
    message = "메시지를 5자 이상 입력해 주세요.";
  }
  errors[fieldName].textContent = message;
  fields[fieldName].classList.toggle("invalid", Boolean(message));
  return !message;
};

Object.keys(fields).forEach((fieldName) => {
  fields[fieldName].addEventListener("input", () => {
    validateField(fieldName);
    formFeedback.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const validationResults = Object.keys(fields).map((fieldName) => validateField(fieldName));
  const isValid = validationResults.every(Boolean);

  if (!isValid) {
    formFeedback.textContent = "입력 내용을 확인해 주세요.";
    return;
  }

  const { name, email, message } = Object.fromEntries(new FormData(contactForm));
  formFeedback.textContent = `${name}님, 입력이 정상적으로 확인되었습니다. (실제 이메일은 전송되지 않습니다.)`;
  console.info("문의 폼 테스트 데이터:", { name, email, message });
  contactForm.reset();
  Object.values(errors).forEach((errorElement) => { errorElement.textContent = ""; });
  Object.values(fields).forEach((field) => field.classList.remove("invalid"));
});

// Footer 연도 자동 표시
document.querySelector("#current-year").textContent = new Date().getFullYear();
