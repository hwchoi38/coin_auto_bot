// 모바일 화면에서 메뉴 버튼으로 내비게이션을 열고 닫습니다.
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menuButton.textContent = isOpen ? "×" : "☰";
});

// 메뉴 항목을 선택하면 모바일 메뉴를 닫습니다.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    menuButton.textContent = "☰";
  });
});
