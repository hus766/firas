// JavaScript للموقع الانتخابي

document.addEventListener('DOMContentLoaded', function() {
    // تفعيل القائمة المتنقلة
    initMobileMenu();
    
    // تفعيل أنيميشن العدادات
    initCounterAnimation();
    
    // تفعيل فلتر المعرض
    initGalleryFilter();
    
    // تفعيل النماذج
    initForms();
    
    // تفعيل التأثيرات على التمرير
    initScrollEffects();
    
    // تفعيل تشغيل الفيديو
    initVideoPlay();
    
    // تفعيل التأثيرات الجديدة
    initAdvancedEffects();
    
    // تفعيل التحميل التدريجي للصور
    initLazyLoading();
    
    // تفعيل الإشعارات
    initNotifications();
    
    // تفعيل الخريطة التفاعلية
    initInteractiveMap();
    
    // تفعيل تحسينات الأيقونات للهواتف
    initIconEnhancements();
    
    // تفعيل أيقونات التبديل
    initToggleIcons();
});

// القائمة المتنقلة مع تحسينات للهواتف
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (hamburger && navMenu) {
        // تحسين تأثير الهامبرغر مع دعم إمكانية الوصول
        function toggleMenu(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isActive = navMenu.classList.contains('active');
            
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // تحديث خصائص إمكانية الوصول
            hamburger.setAttribute('aria-expanded', !isActive);
            hamburger.setAttribute('aria-label', !isActive ? 'إغلاق القائمة' : 'فتح القائمة');
            
            // منع التمرير عند فتح القائمة
            if (!isActive) {
                body.style.overflow = 'hidden';
                body.style.position = 'fixed';
                body.style.width = '100%';
                body.style.top = `-${window.scrollY}px`;
                
                // إضافة تأثير اهتزاز خفيف للهواتف
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
            } else {
                const scrollY = body.style.top;
                body.style.overflow = '';
                body.style.position = '';
                body.style.width = '';
                body.style.top = '';
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }
        
        hamburger.addEventListener('click', toggleMenu);
        
        // دعم لوحة المفاتيح
        hamburger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                toggleMenu(e);
            }
        });
        
        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                closeMenu();
            }
        });
        
        // إغلاق القائمة عند تغيير حجم الشاشة
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
        
        // إغلاق القائمة بمفتاح Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
        
        function closeMenu() {
            if (navMenu.classList.contains('active')) {
                const scrollY = body.style.top;
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                
                // تحديث خصائص إمكانية الوصول
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.setAttribute('aria-label', 'فتح القائمة');
                
                body.style.overflow = '';
                body.style.position = '';
                body.style.width = '';
                body.style.top = '';
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }
    }
}

// أنيميشن العدادات
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000; // مدة الأنيميشن بالميلي ثانية
        const step = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (target >= 1000 ? '+' : '');
                counter.classList.add('animated');
            }
        };
        
        updateCounter();
    };
    
    // تشغيل الأنيميشن عند ظهور العنصر في الشاشة
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
            }
        });
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// فلتر معرض الصور
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة الكلاس النشط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة الكلاس النشط للزر المضغوط
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // تفعيل lightbox للصور
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                openLightbox(img.src, img.alt);
            }
        });
    });
}

// Lightbox للصور
function openLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${src}" alt="${alt}">
            <div class="lightbox-caption">${alt}</div>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // إغلاق الـ lightbox
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    function closeLightbox() {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
    }
}

// معالجة النماذج
function initForms() {
    // نموذج الانضمام للحملة
    const joinForm = document.getElementById('joinForm');
    if (joinForm) {
        joinForm.addEventListener('submit', handleJoinForm);
    }
    
    // نموذج الاتصال
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function handleJoinForm(e) {
    e.preventDefault();
    
    // جمع بيانات النموذج
    const formData = new FormData(e.target);
    const data = {};
    
    // الحقول العادية
    for (let [key, value] of formData.entries()) {
        if (key !== 'participationType') {
            data[key] = value;
        }
    }
    
    // الحقول متعددة القيم (نوع المشاركة)
    const participationTypes = formData.getAll('participationType');
    data.participationType = participationTypes;
    
    // عرض رسالة نجاح
    showSuccessMessage('تم تسجيل طلبك بنجاح! سنتواصل معك قريباً.');
    
    // إعادة تعيين النموذج
    e.target.reset();
    
    console.log('بيانات نموذج الانضمام:', data);
}

function handleContactForm(e) {
    e.preventDefault();
    
    // جمع بيانات النموذج
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // عرض رسالة نجاح
    showSuccessMessage('تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت.');
    
    // إعادة تعيين النموذج
    e.target.reset();
    
    console.log('بيانات نموذج الاتصال:', data);
}

// عرض رسالة النجاح
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(successDiv);
    
    // إظهار الرسالة
    setTimeout(() => {
        successDiv.classList.add('show');
    }, 100);
    
    // إخفاء الرسالة بعد 5 ثوان
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(successDiv)) {
                document.body.removeChild(successDiv);
            }
        }, 300);
    }, 5000);
}

// تأثيرات التمرير
function initScrollEffects() {
    const elements = document.querySelectorAll('.fade-in, .vision-card, .news-card, .award-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// تشغيل الفيديو
function initVideoPlay() {
    const videoItems = document.querySelectorAll('.video-item');
    
    videoItems.forEach(item => {
        const playButton = item.querySelector('.play-button');
        if (playButton) {
            playButton.addEventListener('click', () => {
                // هنا يمكن إضافة منطق تشغيل الفيديو
                // مثل فتح modal أو تشغيل الفيديو مباشرة
                alert('سيتم تشغيل الفيديو قريباً!');
            });
        }
    });
}

// وظائف مساعدة للخريطة (مؤقتة)
function showOnMap() {
    // يمكن استبدالها بخريطة حقيقية لاحقاً
    alert('سيتم فتح الخريطة في تطبيق منفصل');
}

// التمرير السلس للروابط الداخلية
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// إضافة تأثير الـ parallax البسيط
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// تحسين الأداء - تحديث حالة التمرير
let ticking = false;

function updateScrollState() {
    const scrollTop = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollState);
        ticking = true;
    }
});

// التأثيرات المتقدمة
function initAdvancedEffects() {
    // تأثير الكتابة المتحركة
    const typewriterElements = document.querySelectorAll('.typewriter');
    typewriterElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '3px solid var(--secondary-color)';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    });
    
    // تأثير الجسيمات المتحركة
    createFloatingParticles();
    
    // تأثير الموجة على الأزرار
    addRippleEffect();
    
    // تأثير التحميل للكروت
    addCardLoadingEffect();
}

// إنشاء جسيمات متحركة
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: rgba(56, 161, 105, ${Math.random() * 0.5 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite linear;
            pointer-events: none;
            z-index: 1;
        `;
        hero.appendChild(particle);
    }
}

// إضافة تأثير الموجة للأزرار
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// إضافة تأثير التحميل للكروت
function addCardLoadingEffect() {
    const cards = document.querySelectorAll('.vision-card, .news-card, .quality-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// التحميل التدريجي للصور
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy');
        imageObserver.observe(img);
    });
}

// نظام الإشعارات
function initNotifications() {
    // إشعار الترحيب
    setTimeout(() => {
        showNotification('مرحباً بك في موقع الأستاذ فراس رحيم مجيسر', 'info');
    }, 2000);
    
    // إشعار دعوة للمشاركة
    setTimeout(() => {
        showNotification('لا تنس الانضمام لحملة التغيير!', 'success');
    }, 10000);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        info: 'fas fa-info-circle',
        success: 'fas fa-check-circle',
        warning: 'fas fa-exclamation-triangle',
        error: 'fas fa-times-circle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--light-color);
        color: var(--text-dark);
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        border-left: 4px solid var(--${type === 'info' ? 'primary' : type === 'success' ? 'secondary' : type === 'warning' ? 'accent' : 'primary'}-color);
        transform: translateX(400px);
        transition: all 0.3s ease;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // إخفاء الإشعار تلقائياً
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // إغلاق الإشعار يدوياً
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
}

function hideNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 300);
}

// الخريطة التفاعلية
function initInteractiveMap() {
    const mapButtons = document.querySelectorAll('.map-button');
    mapButtons.forEach(button => {
        button.addEventListener('click', function() {
            const location = this.dataset.location;
            showLocationInfo(location);
        });
    });
}

function showLocationInfo(location) {
    const locations = {
        'karrada': {
            name: 'الكرادة',
            description: 'منطقة حيوية في قلب بغداد',
            projects: ['تطوير الشوارع', 'تحسين الخدمات', 'دعم التجار']
        },
        'shaala': {
            name: 'الشعلة',
            description: 'منطقة شعبية تحتاج للتطوير',
            projects: ['برامج الدعم الاجتماعي', 'تحسين البنية التحتية', 'مراكز الشباب']
        }
    };
    
    const locationData = locations[location];
    if (locationData) {
        const modal = createLocationModal(locationData);
        document.body.appendChild(modal);
    }
}

function createLocationModal(data) {
    const modal = document.createElement('div');
    modal.className = 'location-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${data.name}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>${data.description}</p>
                <h4>المشاريع المخططة:</h4>
                <ul>
                    ${data.projects.map(project => `<li>${project}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: var(--light-color);
        padding: 2rem;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        transform: scale(0.7);
        transition: transform 0.3s ease;
    `;
    
    // إظهار المودال
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // إغلاق المودال
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        modalContent.style.transform = 'scale(0.7)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBtn.click();
        }
    });
    
    return modal;
}

// تحسين تأثير العداد
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : '');
                counter.classList.add('animated');
                
                // إضافة تأثير الاحتفال
                createCelebrationEffect(counter);
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
            }
        });
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// تأثير الاحتفال للإحصائيات
function createCelebrationEffect(element) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: var(--secondary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
        `;
        
        const rect = element.getBoundingClientRect();
        particle.style.left = (rect.left + rect.width / 2) + 'px';
        particle.style.top = (rect.top + rect.height / 2) + 'px';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = 0, y = 0;
        const animate = () => {
            x += vx * 0.02;
            y += vy * 0.02 + 2; // الجاذبية
            
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = Math.max(0, 1 - Math.abs(y) / 100);
            
            if (particle.style.opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };
        
        animate();
    }
}

// تحسين التمرير السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // إضافة تأثير التركيز
            target.style.boxShadow = '0 0 20px rgba(56, 161, 105, 0.3)';
            setTimeout(() => {
                target.style.boxShadow = '';
            }, 2000);
        }
    });
});

// إضافة CSS للأنيميشن الجديدة
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .loaded {
        opacity: 1;
    }
    
    .floating-particle {
        animation: float 20s infinite linear;
    }
    
    @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); }
        100% { transform: translateY(-100px) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// تحسينات إضافية للهواتف
function initMobileOptimizations() {
    // تحسين الأداء على الهواتف
    if (window.innerWidth <= 768) {
        // تقليل عدد الجسيمات على الهواتف
        const particles = document.querySelectorAll('.floating-particle');
        particles.forEach((particle, index) => {
            if (index > 5) {
                particle.remove();
            }
        });
        
        // تحسين تأثيرات التمرير
        const parallaxElements = document.querySelectorAll('.hero');
        parallaxElements.forEach(element => {
            element.style.transform = 'none';
        });
    }
    
    // تحسين اللمس
    document.addEventListener('touchstart', function() {}, {passive: true});
    document.addEventListener('touchmove', function() {}, {passive: true});
    
    // تحسين الأداء للأجهزة الضعيفة
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        // تقليل التأثيرات على الأجهزة الضعيفة
        const performanceStyle = document.createElement('style');
        performanceStyle.textContent = `
            * {
                animation-duration: 0.1s !important;
                transition-duration: 0.1s !important;
            }
            .floating-particle {
                display: none !important;
            }
        `;
        document.head.appendChild(performanceStyle);
    }
}

// إضافة دعم للإيماءات على الهواتف
function initTouchGestures() {
    let startX, startY, endX, endY;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, {passive: true});
    
    document.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        endY = e.changedTouches[0].clientY;
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        
        // إغلاق القائمة بالسحب لليسار
        if (deltaX < -100 && Math.abs(deltaY) < 50) {
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                // استعادة التمرير
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.width = '';
                document.body.style.top = '';
            }
        }
    }, {passive: true});
}

// تحسين الأداء للتمرير على الهواتف
let ticking = false;
function optimizedScrollHandler() {
    if (!ticking && window.innerWidth > 768) {
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
            
            ticking = false;
        });
        ticking = true;
    }
}

// تشغيل التحسينات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initMobileOptimizations();
    initTouchGestures();
    
    // استبدال معالج التمرير القديم بالمحسن
    window.removeEventListener('scroll', () => {});
    window.addEventListener('scroll', optimizedScrollHandler, {passive: true});
});

// إضافة تحسينات CSS للهواتف
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
    /* تحسينات للهواتف */
    @media (max-width: 768px) {
        .success-message {
            top: 10px;
            right: 10px;
            left: 10px;
            transform: translateY(-100%);
            font-size: 0.9rem;
            padding: 0.8rem 1rem;
            max-width: none;
        }
        
        .success-message.show {
            transform: translateY(0);
        }
        
        .lightbox {
            padding: 10px;
        }
        
        .lightbox img {
            max-height: calc(100vh - 80px);
            border-radius: 10px;
        }
        
        .lightbox-close {
            top: -40px;
            right: -10px;
            font-size: 1.5rem;
            width: 35px;
            height: 35px;
            background: rgba(0, 0, 0, 0.7);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .lightbox-caption {
            font-size: 1rem;
            margin-top: 15px;
            position: static;
            color: white;
            text-align: center;
        }
        
        /* تحسين الجسيمات للهواتف */
        .floating-particle {
            display: none;
        }
        
        /* تحسين تأثير الريبل للهواتف */
        .btn {
            -webkit-tap-highlight-color: transparent;
            touch-action: manipulation;
        }
        
        /* تحسين التركيز للهواتف */
        .btn:focus, input:focus, textarea:focus, select:focus {
            outline: 3px solid var(--secondary-color);
            outline-offset: 2px;
        }
        
        /* تحسين الهوفر للأجهزة اللمسية */
        @media (hover: none) {
            .vision-card:hover, .news-card:hover, .btn:hover {
                transform: none;
            }
            
            .stat-number:hover {
                animation: none;
            }
        }
    }
    
    @media (max-width: 480px) {
        .success-message {
            font-size: 0.8rem;
            padding: 0.7rem 0.8rem;
        }
        
        .lightbox-caption {
            font-size: 0.9rem;
        }
        
        .lightbox-close {
            width: 30px;
            height: 30px;
            font-size: 1.2rem;
        }
    }
    
    /* تحسين الأداء */
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
        
        .floating-particle {
            display: none !important;
        }
    }
`;
document.head.appendChild(mobileStyle);

// تحسينات الأيقونات للهواتف
function initIconEnhancements() {
    // تحسين تأثيرات اللمس للأيقونات
    const touchableIcons = document.querySelectorAll('.social-links a, .vision-card, .hamburger');
    
    touchableIcons.forEach(icon => {
        // إضافة تأثير الضغط
        icon.addEventListener('touchstart', function(e) {
            this.style.transform = 'scale(0.95)';
            
            // إضافة اهتزاز خفيف للهواتف
            if (navigator.vibrate) {
                navigator.vibrate(30);
            }
        }, { passive: true });
        
        icon.addEventListener('touchend', function(e) {
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        }, { passive: true });
        
        // منع التأثيرات المتضاربة
        icon.addEventListener('touchcancel', function(e) {
            this.style.transform = '';
        }, { passive: true });
    });
    
    // تحسين أيقونات وسائل التواصل الاجتماعي
    const socialIcons = document.querySelectorAll('.social-links a');
    socialIcons.forEach(icon => {
        // إضافة تأثير موجة عند النقر
        icon.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // تحسين أيقونات قسم الرؤية
    const visionCards = document.querySelectorAll('.vision-card');
    visionCards.forEach(card => {
        const icon = card.querySelector('i');
        if (icon) {
            // إضافة تأثير دوران خفيف عند التمرير
            card.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) { // فقط للشاشات الكبيرة
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (window.innerWidth > 768) {
                    icon.style.transform = '';
                }
            });
            
            // تأثير للمس على الهواتف
            card.addEventListener('touchstart', function() {
                icon.style.transform = 'scale(1.05)';
            }, { passive: true });
            
            card.addEventListener('touchend', function() {
                setTimeout(() => {
                    icon.style.transform = '';
                }, 200);
            }, { passive: true });
        }
    });
    
    // تحسين إمكانية الوصول للأيقونات
    const interactiveIcons = document.querySelectorAll('.social-links a, .hamburger');
    interactiveIcons.forEach(icon => {
        // إضافة دعم لوحة المفاتيح
        icon.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // تحسين التركيز
        icon.addEventListener('focus', function() {
            this.style.outline = '2px solid #4299e1';
            this.style.outlineOffset = '2px';
        });
        
        icon.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
    
    // إضافة CSS للتأثيرات الجديدة
    const iconStyles = document.createElement('style');
    iconStyles.textContent = `
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .social-links a {
            position: relative;
            overflow: hidden;
        }
        
        /* تحسين التركيز للأجهزة اللمسية */
        @media (hover: none) and (pointer: coarse) {
            .social-links a:focus,
            .hamburger:focus {
                outline: 3px solid #4299e1;
                outline-offset: 3px;
            }
        }
        
        /* تحسين الأداء */
        .vision-card i,
        .social-links a,
        .hamburger {
            will-change: transform;
            backface-visibility: hidden;
        }
    `;
    document.head.appendChild(iconStyles);
}

// تفعيل أيقونات التبديل
function initToggleIcons() {
    // تبديل حجم الخط
    const fontSizeToggle = document.querySelector('.font-size-toggle');
    if (fontSizeToggle) {
        let currentFontSize = 'normal';
        const fontSizes = ['normal', 'large', 'extra-large'];
        let currentIndex = 0;
        
        fontSizeToggle.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % fontSizes.length;
            currentFontSize = fontSizes[currentIndex];
            
            // تطبيق حجم الخط
            document.body.classList.remove('font-large', 'font-extra-large');
            if (currentFontSize !== 'normal') {
                document.body.classList.add(`font-${currentFontSize.replace('-', '-')}`);
            }
            
            // تحديث حالة الزر
            this.setAttribute('aria-pressed', currentFontSize !== 'normal');
            
            // إضافة اهتزاز للهواتف
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            // حفظ التفضيل
            localStorage.setItem('fontSize', currentFontSize);
        });
        
        // استرجاع التفضيل المحفوظ
        const savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize && savedFontSize !== 'normal') {
            document.body.classList.add(`font-${savedFontSize.replace('-', '-')}`);
            currentIndex = fontSizes.indexOf(savedFontSize);
            fontSizeToggle.setAttribute('aria-pressed', 'true');
        }
    }
    
    // تبديل التباين
    const contrastToggle = document.querySelector('.contrast-toggle');
    if (contrastToggle) {
        let highContrast = false;
        
        contrastToggle.addEventListener('click', function() {
            highContrast = !highContrast;
            
            // تطبيق التباين العالي
            document.body.classList.toggle('high-contrast', highContrast);
            
            // تحديث حالة الزر
            this.setAttribute('aria-pressed', highContrast);
            
            // إضافة اهتزاز للهواتف
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            // حفظ التفضيل
            localStorage.setItem('highContrast', highContrast);
        });
        
        // استرجاع التفضيل المحفوظ
        const savedContrast = localStorage.getItem('highContrast') === 'true';
        if (savedContrast) {
            document.body.classList.add('high-contrast');
            contrastToggle.setAttribute('aria-pressed', 'true');
            highContrast = true;
        }
    }
    
    // إضافة CSS للتأثيرات
    const toggleStyles = document.createElement('style');
    toggleStyles.textContent = `
        /* أحجام الخطوط */
        .font-large {
            font-size: 110% !important;
        }
        
        .font-large h1 { font-size: 1.2em !important; }
        .font-large h2 { font-size: 1.15em !important; }
        .font-large h3 { font-size: 1.1em !important; }
        .font-large p, .font-large a, .font-large span { font-size: 1.1em !important; }
        
        .font-extra-large {
            font-size: 125% !important;
        }
        
        .font-extra-large h1 { font-size: 1.4em !important; }
        .font-extra-large h2 { font-size: 1.3em !important; }
        .font-extra-large h3 { font-size: 1.2em !important; }
        .font-extra-large p, .font-extra-large a, .font-extra-large span { font-size: 1.25em !important; }
        
        /* التباين العالي */
        .high-contrast {
            filter: contrast(150%) brightness(110%);
        }
        
        .high-contrast .btn {
            border: 2px solid currentColor !important;
            font-weight: bold !important;
        }
        
        .high-contrast .vision-card,
        .high-contrast .news-card {
            border: 2px solid var(--primary-color) !important;
        }
        
        .high-contrast a {
            text-decoration: underline !important;
            font-weight: bold !important;
        }
        
        .high-contrast .social-links a {
            border: 2px solid white !important;
        }
        
        /* تحسينات للهواتف */
        @media (max-width: 768px) {
            .font-large {
                font-size: 105% !important;
            }
            
            .font-extra-large {
                font-size: 115% !important;
            }
            
            .font-large .btn,
            .font-extra-large .btn {
                min-height: 48px !important;
                padding: 16px 24px !important;
            }
        }
        
        @media (max-width: 480px) {
            .font-large {
                font-size: 102% !important;
            }
            
            .font-extra-large {
                font-size: 108% !important;
            }
        }
        
        /* تحسين الأداء */
        .font-large *,
        .font-extra-large *,
        .high-contrast * {
            will-change: auto;
        }
    `;
    document.head.appendChild(toggleStyles);
    
    // تحسين إمكانية الوصول
    const toggleButtons = document.querySelectorAll('.interface-toggle');
    toggleButtons.forEach(button => {
        // دعم لوحة المفاتيح
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // تحسين التركيز
        button.addEventListener('focus', function() {
            this.style.outline = '3px solid #4299e1';
            this.style.outlineOffset = '2px';
        });
        
        button.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}
