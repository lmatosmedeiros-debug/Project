const burgerBtn = document.querySelector(".burger-btn");
const mainNav = document.querySelector(".main-nav");

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}
