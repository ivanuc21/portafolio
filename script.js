const navLinks = document.querySelector(".navLinks");
const menuToggle = document.querySelector(".menuToggle");
const closeIcon = document.querySelector(".cerrar");
const menuIcon = document.querySelector(".menu");
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
    const isActive = menuToggle.classList.contains('active')
    menuIcon.style.display = isActive ? 'none' : 'block';
    closeIcon.style.display = isActive ? 'block' : 'none';
});
