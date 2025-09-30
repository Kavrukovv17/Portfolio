// script.js
// Навигационно меню за мобилни устройства
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Превключване на навигацията
    nav.classList.toggle('active');
    burger.classList.toggle('toggle');
    
    // Анимация на линковете
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
});

// Плавно скролване за навигационните линкове
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Анимация при скролване
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Наблюдаване на елементи за анимация
document.querySelectorAll('.link-card, .video-container, .project-card, .experience-card, .hobby-card, .certificate-card').forEach(el => {
    observer.observe(el);
});

// Активна навигация според текущата страница
const currentPage = location.pathname.split('/').pop();
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(item => {
    if (item.getAttribute('href') === currentPage) {
        item.classList.add('active');
    }
});

// Form validation for contact page
if (document.getElementById('contactForm')) {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        const agree = document.getElementById('agree').checked;
        
        if (!name || !email || !subject || !message || !agree) {
            alert('Моля, попълнете всички задължителни полета!');
            return;
        }
        
        // Simulate form submission
        alert('Благодаря ви за съобщението! Ще се свържа с вас скоро.');
        this.reset();
    });
}