const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        themeToggle.textContent =
            document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
}