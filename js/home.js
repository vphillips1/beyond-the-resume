// Select the mobile menu button and navigation links
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open or close the mobile navigation menu
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Portfolio dropdown menu
const portfolioToggle = document.getElementById("portfolio-toggle");
const portfolioMenu = document.getElementById("portfolio-menu");

portfolioToggle.addEventListener("click", function () {
    const isOpen = portfolioMenu.classList.toggle("active");
    portfolioToggle.setAttribute("aria-expanded", isOpen);
});

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {
    if (!event.target.closest(".dropdown")) {
        portfolioMenu.classList.remove("active");
        portfolioToggle.setAttribute("aria-expanded", "false");
    }
});