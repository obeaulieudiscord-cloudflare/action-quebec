
// =========================================
// ACTION QUÉBEC — SCRIPT PRINCIPAL
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Ouvrir et fermer le menu sur téléphone
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const menuIsOpen = navLinks.classList.contains("active");

        menuToggle.textContent = menuIsOpen ? "✕" : "☰";
        menuToggle.setAttribute(
            "aria-label",
            menuIsOpen ? "Fermer le menu" : "Ouvrir le menu"
        );
    });

    // Fermer le menu après avoir cliqué sur un lien
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        });
    });
}
