// Language Translation System
const translations = {
    ar: {
        nav: {
            home: 'الرئيسية',
            about: 'من أنا',
            skills: 'المهارات',
            projects: 'المشاريع',
            contact: 'اتصل بي'
        },
        hero: {
            greeting: 'مرحباً، أنا',
            name: 'مطور الويب',
            title: 'أصمم وأطور مواقع ويب احترافية',
            description: 'متخصص في تطوير واجهات المستخدم الحديثة وتجارب تفاعلية باستخدام أحدث التقنيات',
            viewWork: 'شاهد أعمالي',
            contact: 'تواصل معي',
            scroll: 'انتقل للأسفل'
        },
        about: {
            title: 'من أنا',
            subtitle: 'تعرف على المزيد عني',
            heading: 'مطور ويب متحمس',
            para1: 'أنا اسمي <span class="highlight-name">ادم عبدالله السبيعي</span>. أنا مطور ويب متخصص في إنشاء تطبيقات ويب حديثة وسريعة وسهلة الاستخدام. لدي خبرة واسعة في تطوير واجهات المستخدم باستخدام React و Vue.js، بالإضافة إلى تطوير واجهات برمجة التطبيقات باستخدام Node.js.',
            para2: 'أؤمن بأن التصميم الجيد والكود النظيف هما أساس أي مشروع ناجح. أعمل دائماً على تحسين مهاراتي وتعلم التقنيات الجديدة لضمان تقديم أفضل الحلول لعملائي.',
            stats: {
                projects: 'مشروع مكتمل',
                experience: 'سنوات خبرة',
                clients: 'عميل سعيد'
            }
        },
        skills: {
            title: 'المهارات',
            subtitle: 'التقنيات والأدوات التي أستخدمها',
            design: {
                title: 'التصميم والمحتوى',
                logo: 'تصميم لوجو',
                motion: 'إنشاء أوتو ميشن',
                content: 'كتابة محتوى',
                graphic: 'تصميم جرافيك'
            }
        },
        projects: {
            title: 'المشاريع',
            subtitle: 'بعض من أعمالي الأخيرة',
            view: 'عرض المشروع',
            code: 'الكود',
            project1: {
                title: 'موقع ويب شركة الصفوة فارما',
                description: 'موقع ويب احترافي لشركة الصفوة فارما مع تصميم حديث وواجهة مستخدم سهلة الاستخدام لعرض منتجات الشركة وخدماتها'
            },
            project2: {
                title: 'متجر إلكتروني شركة الصفوة فارما',
                description: 'منصة تجارة إلكترونية كاملة لشركة الصفوة فارما مع نظام دفع آمن وإدارة المخزون وسلة تسوق متقدمة'
            }
        },
        contact: {
            title: 'اتصل بي',
            subtitle: 'دعنا نعمل معاً على مشروعك القادم',
            info: {
                title: 'معلومات التواصل',
                description: 'أنا متاح دائماً لمناقشة مشاريع جديدة أو فرص عمل. لا تتردد في التواصل معي!'
            },
            location: 'القاهرة، مصر',
            form: {
                name: 'الاسم',
                namePlaceholder: 'الاسم',
                email: 'البريد الإلكتروني',
                emailPlaceholder: 'البريد الإلكتروني',
                subject: 'الموضوع',
                subjectPlaceholder: 'الموضوع',
                message: 'الرسالة',
                messagePlaceholder: 'الرسالة',
                submit: 'إرسال الرسالة'
            }
        },
        footer: {
            copyright: 'جميع الحقوق محفوظة'
        }
    },
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact'
        },
        hero: {
            greeting: 'Hi, I\'m',
            name: 'Web Developer',
            title: 'I design and develop professional websites',
            description: 'Specialized in developing modern user interfaces and interactive experiences using the latest technologies',
            viewWork: 'View My Work',
            contact: 'Contact Me',
            scroll: 'Scroll Down'
        },
        about: {
            title: 'About Me',
            subtitle: 'Learn more about me',
            heading: 'Passionate Web Developer',
            para1: 'My name is <span class="highlight-name">Adam Abdalla Elsebiey</span>. I am a web developer specialized in creating modern, fast, and user-friendly web applications. I have extensive experience in developing user interfaces using React and Vue.js, in addition to developing APIs using Node.js.',
            para2: 'I believe that good design and clean code are the foundation of any successful project. I always work on improving my skills and learning new technologies to ensure providing the best solutions for my clients.',
            stats: {
                projects: 'Completed Projects',
                experience: 'Years of Experience',
                clients: 'Happy Clients'
            }
        },
        skills: {
            title: 'Skills',
            subtitle: 'Technologies and tools I use',
            design: {
                title: 'Design & Content',
                logo: 'Logo Design',
                motion: 'Motion Graphics',
                content: 'Content Writing',
                graphic: 'Graphic Design'
            }
        },
        projects: {
            title: 'Projects',
            subtitle: 'Some of my recent work',
            view: 'View Project',
            code: 'Code',
            project1: {
                title: 'Al-Safwa Pharma Company Website',
                description: 'Professional website for Al-Safwa Pharma Company with modern design and user-friendly interface to display company products and services'
            },
            project2: {
                title: 'Al-Safwa Pharma E-commerce Store',
                description: 'Complete e-commerce platform for Al-Safwa Pharma Company with secure payment system, inventory management, and advanced shopping cart'
            }
        },
        contact: {
            title: 'Contact Me',
            subtitle: 'Let\'s work together on your next project',
            info: {
                title: 'Contact Information',
                description: 'I\'m always available to discuss new projects or job opportunities. Don\'t hesitate to contact me!'
            },
            location: 'Cairo, Egypt',
            form: {
                name: 'Name',
                namePlaceholder: 'Name',
                email: 'Email',
                emailPlaceholder: 'Email',
                subject: 'Subject',
                subjectPlaceholder: 'Subject',
                message: 'Message',
                messagePlaceholder: 'Message',
                submit: 'Send Message'
            }
        },
        footer: {
            copyright: 'All rights reserved'
        }
    }
};

let currentLang = localStorage.getItem('language') || 'ar';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations[lang];
        
        for (const k of keys) {
            value = value[k];
        }
        
        if (value) {
            // Use innerHTML to support HTML tags like <span>
            element.innerHTML = value;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const keys = key.split('.');
        let value = translations[lang];
        
        for (const k of keys) {
            value = value[k];
        }
        
        if (value) {
            element.placeholder = value;
        }
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.querySelector('.lang-text').textContent = lang === 'ar' ? 'EN' : 'AR';
    }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    
    // Language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }
});

// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scroll for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Skill Bars Animation
const skillBars = document.querySelectorAll('.skill-progress');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && !bar.classList.contains('animated')) {
            bar.style.width = `${progress}%`;
            bar.classList.add('animated');
        }
    });
};

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.project-card, .skill-category, .about-content, .contact-content');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const whatsappNumber = '01002157715'; // رقم واتساب

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Format message for WhatsApp
    const whatsappMessage = `*رسالة جديدة من موقع البروتوفوليو*

*الاسم:* ${formData.name}
*البريد الإلكتروني:* ${formData.email}
*الموضوع:* ${formData.subject}

*الرسالة:*
${formData.message}

---
تم الإرسال من موقع البروتوفوليو`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Show success message
    alert('شكراً لك! سيتم فتح واتساب لإرسال الرسالة.');
    
    // Reset form
    contactForm.reset();
});

// Typing Effect for Hero Title (Optional Enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Project Cards Hover Effect Enhancement
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Scroll to Top Button (Optional - can be added to HTML)
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
        button.style.background = 'var(--primary-dark)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
        button.style.background = 'var(--primary-color)';
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedScroll = debounce(() => {
    activateNavLink();
    animateSkillBars();
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add focus styles for accessibility
const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
focusableElements.forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--primary-color)';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

