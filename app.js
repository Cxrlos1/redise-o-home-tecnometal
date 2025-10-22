let navMenu = document.querySelector('.nav-menu');
let btnMenu = document.querySelector('.btn-menu');

btnMenu.addEventListener('click', () => {
    navMenu.classList.toggle('nav-menu-open');
});

const navScroll = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navScroll.classList.add('header-scroll');
    } else {
        navScroll.classList.remove('header-scroll');
    }
});