const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  toggle.classList.toggle("night", isDark);
});
