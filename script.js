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

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});


// --- Kode Switch Tema + Lingkaran Foto Orbit Siang / Malam ---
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
    }, 1400);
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


// --- Animasi Scroll Reveal untuk Semua Section ---
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
});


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


// --- Submit Form Contact Tanpa Reload & Tanpa Halaman 404 ---
const contactForm = document.querySelector('form[name="contact-portofolio"]');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);

        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
        })
        .then(() => {
            alert('Terima kasih! Pesan kamu sudah terkirim ke Hafizh.');
            contactForm.reset();
        })
        .catch(() => {
            alert('Maaf, gagal mengirim pesan. Coba lagi ya.');
        });
    });
}


// --- Modal Pop-up Video Projek TA ---
const taModal = document.getElementById('ta-modal');
const openTaBtn = document.getElementById('open-ta-modal');
const closeTaBtn = document.getElementById('close-ta-modal');
const closeTaBackdrop = document.getElementById('close-ta-backdrop');
const taVideo = document.getElementById('ta-demo-video');

function closeTaModal() {
    if (!taModal) return;
    taModal.classList.remove('show');
    taModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (taVideo) {
        taVideo.pause();
        taVideo.currentTime = 0;
    }
}

if (openTaBtn && taModal) {
    openTaBtn.addEventListener('click', () => {
        taModal.classList.add('show');
        taModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
}

if (closeTaBtn) closeTaBtn.addEventListener('click', closeTaModal);
if (closeTaBackdrop) closeTaBackdrop.addEventListener('click', closeTaModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && taModal && taModal.classList.contains('show')) {
        closeTaModal();
    }
});