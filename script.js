/* ============================================================
   RAHUL CHAURASIA — PORTFOLIO SCRIPTS
   ============================================================ */

/* ---------- Typed.js ---------- */
var typed = new Typed('#typed-text', {
    strings: [
        "Java Full Stack Developer",
        "Spring Boot Developer",
        "Web Developer"
    ],
    typeSpeed:  60,
    backSpeed:  25,
    backDelay:  1500,
    loop:       true
});

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('.section');
const navLinks  = document.querySelectorAll('.aside .nav li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

/* ---------- Mobile nav toggler ---------- */
const navToggler = document.querySelector('.nav-toggler');
const aside      = document.querySelector('.aside');

navToggler.addEventListener('click', () => {
    aside.classList.toggle('open');
});

/* Close sidebar when a nav link is clicked on mobile */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 991) {
            aside.classList.remove('open');
        }
    });
});

/* ---------- Smooth scroll for all anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ---------- Contact form send button ---------- */
const sendBtn = document.querySelector('.send-btn');
if (sendBtn) {
    sendBtn.addEventListener('click', () => {
        const inputs    = document.querySelectorAll('.form-control');
        let allFilled   = true;
        inputs.forEach(input => {
            if (!input.value.trim()) allFilled = false;
        });
        if (allFilled) {
            alert('Message sent! Thank you for reaching out.');
            inputs.forEach(input => input.value = '');
        } else {
            alert('Please fill in all fields before sending.');
        }
    });
}
