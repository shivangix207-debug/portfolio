// Find the elements we need
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const yearText = document.querySelector("#year");

// Open or close the mobile menu
function toggleMenu() {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
}

// Close the menu after a link is chosen
function closeMenu() {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", false);
}

// Show the back-to-top button after scrolling down
function updateBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}

menuButton.addEventListener("click", toggleMenu);
navLinks.addEventListener("click", closeMenu);
window.addEventListener("scroll", updateBackToTop);

// Keep the footer year up to date
yearText.textContent = new Date().getFullYear();
