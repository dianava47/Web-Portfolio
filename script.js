const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function setMenu(open) {
  navigation.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenu(!navigation.classList.contains("active"));
});

// Cerrar al hacer clic en un enlace
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Cerrar con Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// Cerrar al pasar a vista de escritorio
window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});
