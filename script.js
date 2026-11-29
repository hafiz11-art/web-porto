// --- Kode untuk Menu Mobile dan Navigasi Aktif ---
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            });
        }
    });
};

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


// --- Kode Switch Tema + Lingkaran Foto Matahari Terbit / Terbenam ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const rootElement = document.documentElement;
const heroSun = document.getElementById('hero-sun');
let sunTimer;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    rootElement.setAttribute('data-theme', 'light');
    themeIcon.classList.replace('bx-sun', 'bx-moon');
}

function triggerPhotoSolar(type) {
    if (!heroSun) return;
    heroSun.classList.remove('sun-rising', 'sun-setting');
    void heroSun.offsetWidth;
    heroSun.classList.add(type);

    clearTimeout(sunTimer);
    sunTimer = setTimeout(() => {
        heroSun.classList.remove('sun-rising', 'sun-setting');
    }, 1250);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = rootElement.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        rootElement.removeAttribute('data-theme');
        themeIcon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('portfolio-theme', 'dark');
        triggerPhotoSolar('sun-setting');
    } else {
        rootElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('portfolio-theme', 'light');
        triggerPhotoSolar('sun-rising');
    }
});


// --- Kode Baca Selengkapnya & Scroll di Kartu Project Mobile ---
document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.project-card');
        card.classList.toggle('expanded');
        btn.textContent = card.classList.contains('expanded') ? 'Tutup' : 'Baca selengkapnya';
    });
});


// --- Kode untuk Animasi Skill Bar saat Scroll ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const skillItems = entry.target.querySelectorAll('.skill-item');
            skillItems.forEach(item => {
                item.classList.add('animate');
            });
        }
    });
}, {
    threshold: 0.2
});

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    observer.observe(skillsSection);
}


// --- Preloader ---
window.onload = function() {
  const preloader = document.getElementById('preloader');
  const mainContent = document.getElementById('main-content');

  preloader.classList.add('preloader-hidden');

  setTimeout(() => {
    mainContent.classList.remove('content-hidden');
    mainContent.classList.add('content-visible');

    setTimeout(() => {
        preloader.style.display = 'none';
    }, 750);

  }, 300);
};