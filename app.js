const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close-btn");
const hamBtn = document.getElementById("ham-btn");

hamBtn.addEventListener("click", () => {
  menu.classList.remove("-translate-x-full", "opacity-0");
});
closeBtn.addEventListener("click", () => {
  menu.classList.add("-translate-x-full", "opacity-0");
});
