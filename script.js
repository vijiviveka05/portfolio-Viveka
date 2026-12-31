// Rotate through a few short descriptions in the hero section.
const changingText = document.getElementById("changingText");
const roles = ["Problem Solver", "Aspiring Developer", "Tech Enthusiast", "Creative Thinker"];
let roleIndex = 0;

changingText.style.transition = "opacity 0.3s ease";

function changeRole() {
  changingText.style.opacity = "0";
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    changingText.textContent = roles[roleIndex];
    changingText.style.opacity = "1";
  }, 300);
}
setInterval(changeRole, 2500);

// Accessible mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Keep the footer year current automatically.
document.querySelector("footer p").textContent =
  `© ${new Date().getFullYear()} VIVEKA. Designed & Developed with curiosity.`;
