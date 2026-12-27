// This site has no server, so the form opens the visitor's own email app
// with the message ready to send.
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const { name, email, message } = Object.fromEntries(new FormData(contactForm));
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
        window.location.href = `mailto:chetankenchgoudar35@gmail.com?subject=${subject}&body=${body}`;
    });
});
