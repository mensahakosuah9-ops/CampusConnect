const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const response = document.getElementById("response");

    response.textContent = "Thank you, " + name + "! Your message has been received.";

    form.reset();

});
// Change Theme functionality
const themeButton = document.getElementById("themeButton");

if (themeButton) {
    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
}
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton) {
    menuButton.addEventListener("click", function() {
        navLinks.classList.toggle("show-menu");
    });
}