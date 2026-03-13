// SMR Enterprises - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const header = document.querySelector('header');
    const dropdowns = document.querySelectorAll('.dropdown');

    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Mobile Dropdown Toggle
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector(':scope > a');
        link.addEventListener('click', function (e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                // Close other dropdowns
                dropdowns.forEach(d => {
                    if (d !== dropdown) d.classList.remove('active');
                });
                dropdown.classList.toggle('active');
            }
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', function (e) {
        if (!e.target.closest('header') && nav && nav.classList.contains('active')) {
            nav.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
            dropdowns.forEach(d => d.classList.remove('active'));
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 992) {
                nav.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        });
    });

    // Header scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', function () {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Active nav link highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
            // If it's in a dropdown, also mark parent
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                parentDropdown.querySelector(':scope > a').classList.add('active');
            }
        }
    });

    // Form submission via WhatsApp
    document.querySelectorAll('.contact-form form').forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = new FormData(this);
            const name = formData.get('name') || '';
            const phone = formData.get('phone') || '';
            const message = formData.get('message') || '';
            const subject = formData.get('subject') || '';
            const address = formData.get('address') || '';
            const serviceType = formData.get('service-type') || '';

            let whatsappText = `Hello SMR Enterprises!%0A%0A`;
            whatsappText += `Name: ${encodeURIComponent(name)}%0A`;
            whatsappText += `Phone: ${encodeURIComponent(phone)}%0A`;
            if (address) whatsappText += `Address: ${encodeURIComponent(address)}%0A`;
            if (subject) whatsappText += `Subject: ${encodeURIComponent(subject)}%0A`;
            if (serviceType) whatsappText += `Service: ${encodeURIComponent(serviceType)}%0A`;
            if (message) whatsappText += `Message: ${encodeURIComponent(message)}`;

            window.open(`https://wa.me/919493700577?text=${whatsappText}`, '_blank');
            this.reset();
        });
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation delay
                const delay = Math.min(index * 80, 400);
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(
        '.category-card, .feature-card, .product-card, .service-card, .value-card, .brand-logo, .stat-item, .contact-item, .paints-brand-card, .paints-type-card, .cement-brand-card, .cement-grade-card, .plumbing-product-card'
    ).forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Handle resize — reset mobile menu on desktop
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 992) {
                nav.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
                dropdowns.forEach(d => d.classList.remove('active'));
            }
        }, 150);
    });
});
