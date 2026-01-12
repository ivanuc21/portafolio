const navLinks = document.querySelector(".navLinks");
const menuToggle = document.querySelector(".menuToggle");
const closeIcon = document.querySelector(".cerrar");
const menuIcon = document.querySelector(".menu");
const form = document.querySelector(".contact-form");
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
    const isActive = menuToggle.classList.contains('active')
    menuIcon.style.display = isActive ? 'none' : 'block';
    closeIcon.style.display = isActive ? 'block' : 'none';
});

emailjs.init('DA7k7nZL9lOE3DTdH')

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        emailjs.sendForm(
            'service_fdxy59o',
            'template_b7a5djc',
            this
        )
            .then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Enviado',
                    text: 'Tu mensaje se envio correctamente',
                })
                this.reset();
            }, (error) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Error al enviar',
                })
                console.log(error);
            });
    })
}
