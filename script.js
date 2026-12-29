/* Mobile Navbar */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('fa-x');
        navbar.classList.toggle('active');
    });

    // Close mobile menu after clicking a navigation link
    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuIcon.classList.remove('fa-x');
            navbar.classList.remove('active');
        });
    });
}

/* Active Navigation Link + Sticky Navbar + Scroll to Top */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');
const scrollTopButton = document.querySelector('.scroll-top');

function handleScroll() {
    const scrollPosition = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');

                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    if (header) {
        header.classList.toggle('sticky', scrollPosition > 100);
    }

    if (scrollTopButton) {
        scrollTopButton.classList.toggle('active', scrollPosition > 400);
    }
}

window.addEventListener('scroll', handleScroll);
handleScroll();

/* Typed.js */
if (document.querySelector('.typing-name') && typeof Typed !== 'undefined') {
    new Typed('.typing-name', {
        strings: ['Prachi Patidar'],
        typeSpeed: 100,
        backSpeed: 60,
        backDelay: 2000,
        loop: false,
        showCursor: true
    });
}

/* Custom Cursor */
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', event => {
        const { clientX, clientY } = event;

        cursorDot.style.left = `${clientX}px`;
        cursorDot.style.top = `${clientY}px`;

        cursorOutline.style.left = `${clientX}px`;
        cursorOutline.style.top = `${clientY}px`;
    });
}