(() => {
    "use strict";

    const $ = window.jQuery || window.$;
    const EMAILJS_SERVICE_ID = 'service_yr4w7ek';
    const EMAILJS_TEMPLATE_ID = 'template_06z0nqi';
    const EMAILJS_PUBLIC_KEY = '30T2_xK0T6hsn5uR5';

    if (window.emailjs) {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    const setupMobileNavigation = () => {
        document.querySelectorAll('.navbar-toggler').forEach((toggle) => {
            const targetSelector = toggle.getAttribute('data-bs-target');
            const menu = targetSelector ? document.querySelector(targetSelector) : null;
            if (!menu) return;

            toggle.addEventListener('click', () => {
                const isOpen = menu.classList.toggle('mobile-open');
                toggle.setAttribute('aria-expanded', String(isOpen));
            });
        });
    };

    const activateNavItem = (link) => {
        const navLinks = document.querySelectorAll('.nav-item.nav-link, .nav-link.dropdown-toggle, .dropdown-item');

        navLinks.forEach((item) => {
            const isActive = item === link;
            item.classList.toggle('active', isActive);
            if (isActive) {
                item.setAttribute('aria-current', 'page');
            } else {
                item.removeAttribute('aria-current');
            }
        });
    };

    const activateNavFromPage = () => {
        const currentPageName = window.location.pathname.split('/').pop();
        const currentPage = currentPageName && currentPageName.includes('.') ? currentPageName : `${currentPageName || 'index'}.html`;
        const navItems = document.querySelectorAll('.navbar-nav a.nav-link, .navbar-nav .dropdown-item');
        const normalizePage = (href) => (href || '').split(/[?#]/)[0].split('/').pop();
        const sectionPages = {
            blog: ['blog.html', 'detail.html', 'detail-1.html', 'detail-2.html', 'detail-3.html', 'detail-4.html', 'detail-5.html', 'detail-6.html'],
            pages: ['price.html', 'feature.html', 'team.html', 'testimonial.html', 'quote.html']
        };

        navItems.forEach((item) => {
            const isExactPage = normalizePage(item.getAttribute('href')) === currentPage;
            const isBlogSection = sectionPages.blog.includes(currentPage) && item.classList.contains('dropdown-toggle') && item.textContent.trim() === 'Blog';
            const isPagesSection = sectionPages.pages.includes(currentPage) && item.classList.contains('dropdown-toggle') && item.textContent.trim() === 'Pages';
            const isActive = isExactPage || isBlogSection || isPagesSection;
            item.classList.toggle('active', isActive);
            item.toggleAttribute('aria-current', isActive);
        });

        document.querySelectorAll('.dropdown-item.active').forEach((item) => {
            item.closest('.dropdown')?.querySelector('.dropdown-toggle')?.classList.add('active');
        });
    };

    const setPageHero = () => {
        const heroSlides = [
            {
                image: 'carousel-1.jpg',
                kicker: 'TECH MADE SIMPLE',
                title: 'Empowering minds through technology'
            },
            {
                image: 'carousel-2.jpeg',
                kicker: 'TRANSFORMING POTENTIAL INTO PERFORMANCE',
                title: 'Creative & Innovative Digital Solution'
            }
        ];

        document.querySelectorAll('#header-carousel .carousel-item').forEach((slide, index) => {
            const content = heroSlides[index] || heroSlides[0];
            const hero = slide.querySelector('img');
            const kicker = slide.querySelector('.hero-kicker, h5');
            const title = slide.querySelector('h1');

            if (hero) {
                hero.src = `img/${content.image}`;
                hero.alt = 'Mcaddy Tech Solutions technology services';
            }
            if (kicker) {
                kicker.textContent = content.kicker;
            }
            if (title) {
                title.textContent = content.title;
            }
        });

        document.querySelectorAll('#header-carousel a.btn-outline-light').forEach((link) => {
            link.href = 'contact.html';
        });

        document.querySelectorAll('.bg-header').forEach((hero) => {
            hero.style.backgroundImage = 'linear-gradient(135deg, rgba(9,30,62,.86), rgba(6,163,218,.34)), url(img/carousel-1.jpg)';
        });
    };

    const ensureVendorStrip = () => {
        if (document.querySelector('.vendor-carousel')) {
            return;
        }

        const footer = document.querySelector('body > .container-fluid.text-light.mt-5');
        if (!footer) {
            return;
        }

        const logos = Array.from({ length: 9 }, (_, index) => `vendor-${index + 1}.${index === 2 || index === 5 ? 'png' : 'jpg'}`);
        const vendorItems = logos.map((logo) => `<div class="vendor-logo-item"><img src="img/${logo}" alt="Client logo"></div>`).join('');
        footer.insertAdjacentHTML('beforeend', `<div class="container-fluid vendor-strip py-4"><div class="container"><div class="vendor-carousel">${vendorItems}</div></div></div>`);
    };

    const ensureWhatsAppFooterContact = () => {
        document.querySelectorAll('body > .container-fluid.text-light.mt-5').forEach((footer) => {
            if (footer.querySelector('.footer-whatsapp')) {
                return;
            }

            const contactColumn = Array.from(footer.querySelectorAll('h6')).find((heading) => heading.textContent.trim() === 'Contact Info')?.closest('.col-lg-3');
            const whatsappMarkup = `<div class="footer-whatsapp"><i class="fab fa-whatsapp"></i><div><p>WhatsApp</p><a href="https://wa.me/233591642112" target="_blank" rel="noopener noreferrer">+233 591 642 112</a></div></div>`;

            if (contactColumn) {
                const phone = Array.from(contactColumn.querySelectorAll('p')).find((item) => item.textContent.includes('+2349130694355'));
                const email = Array.from(contactColumn.querySelectorAll('p')).find((item) => item.textContent.includes('admin@mcaddytechsolutions.com'));
                if (phone) {
                    phone.outerHTML = '<a class="footer-contact-link" href="tel:+2349130694355">+2349130694355</a>';
                }
                if (email) {
                    email.outerHTML = '<a class="footer-contact-link" href="mailto:admin@mcaddytechsolutions.com">admin@mcaddytechsolutions.com</a>';
                }
                contactColumn.insertAdjacentHTML('beforeend', whatsappMarkup);
            } else {
                footer.querySelector('.container')?.insertAdjacentHTML('afterbegin', `<div class="footer-whatsapp footer-whatsapp-compact">${whatsappMarkup}</div>`);
            }
        });
    };

    const hideSpinner = () => {
        const spinner = document.getElementById('spinner');
        if (spinner) {
            spinner.classList.remove('show');
        }
    };

    document.querySelectorAll('.nav-item.nav-link, .nav-link.dropdown-toggle, .dropdown-item').forEach((link) => {
        link.addEventListener('click', function () {
            activateNavItem(this);
        });
    });

    activateNavFromPage();
    setPageHero();
    ensureVendorStrip();
    ensureWhatsAppFooterContact();
    setupMobileNavigation();

    if ($) {
        hideSpinner();

        if (typeof WOW === 'function') {
            new WOW().init();
        }

        if ($.fn && $.fn.owlCarousel) {
            $('.testimonial-carousel').owlCarousel({
                autoplay: true,
                autoplayTimeout: 5000,
                smartSpeed: 1000,
                loop: true,
                margin: 24,
                dots: true,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    1200: { items: 2 }
                }
            });

            $('.vendor-carousel').owlCarousel({
                autoplay: true,
                autoplayTimeout: 2800,
                smartSpeed: 900,
                loop: true,
                margin: 18,
                dots: false,
                nav: false,
                responsive: {
                    0: { items: 2 },
                    576: { items: 3 },
                    768: { items: 4 },
                    992: { items: 5 }
                }
            });
        }

        $(window).scroll(function () {
            if ($(this).scrollTop() > 45) {
                $('.navbar').addClass('sticky-top shadow-sm');
            } else {
                $('.navbar').removeClass('sticky-top shadow-sm');
            }
        });

        const $dropdown = $('.dropdown');
        const $dropdownToggle = $('.dropdown-toggle');
        const $dropdownMenu = $('.dropdown-menu');
        const showClass = 'show';

        $(window).on('load resize', function () {
            if (this.matchMedia('(min-width: 992px)').matches) {
                $dropdown.hover(
                    function () {
                        const $this = $(this);
                        $this.addClass(showClass);
                        $this.find($dropdownToggle).attr('aria-expanded', 'true');
                        $this.find($dropdownMenu).addClass(showClass);
                    },
                    function () {
                        const $this = $(this);
                        $this.removeClass(showClass);
                        $this.find($dropdownToggle).attr('aria-expanded', 'false');
                        $this.find($dropdownMenu).removeClass(showClass);
                    }
                );
            } else {
                $dropdown.off('mouseenter mouseleave');
            }
        });

        if ($.fn.counterUp) {
            $('[data-toggle="counter-up"]').counterUp({
                delay: 10,
                time: 2000
            });
        }

        $(document).ready(function () {
            $('#newsletterForm').on('submit', function (e) {
                e.preventDefault();
                const emailInput = $('#newsletterEmail');
                const email = emailInput.val().trim();
                const messageDiv = $('#newsletterMessage');
                const submitBtn = $(this).find('button[type="submit"]');

                if (!email) return;

                submitBtn.prop('disabled', true).text('...');
                messageDiv.hide();

                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    form_type: 'Newsletter Subscription',
                    from_name: 'Newsletter Subscriber',
                    from_email: email,
                    subject: 'Newsletter Subscription',
                    message: 'A user subscribed to the newsletter with email: ' + email
                }).then(function () {
                    messageDiv.html('<span style="color: #4CAF50;">✅ Subscribed successfully!</span>').fadeIn();
                    emailInput.val('');
                }).catch(function () {
                    messageDiv.html('<span style="color: #ff6b6b;">Error sending subscription request.</span>').fadeIn();
                }).finally(function () {
                    submitBtn.prop('disabled', false).text('SUBSCRIBE');
                });
            });

            $('#contactForm').on('submit', function (e) {
                e.preventDefault();
                const form = this;
                const btn = $(form).find('button[type="submit"]');
                const msgDiv = $('#contactFormMessage');

                btn.prop('disabled', true).text('Sending...');

                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    form_type: 'Contact Form',
                    from_name: $('#contactName').val(),
                    from_email: $('#contactEmail').val(),
                    subject: $('#contactSubject').val() || 'Contact Form Submission',
                    message: $('#contactMessage').val()
                }).then(function () {
                    msgDiv.html('<span style="color: #4CAF50;">✅ Message sent successfully!</span>');
                    form.reset();
                }).catch(function () {
                    msgDiv.html('<span style="color: #ff6b6b;">Failed to send. Please try again.</span>');
                }).finally(function () {
                    btn.prop('disabled', false).text('Send Message');
                });
            });

            $('#quoteForm, #homeQuoteForm').on('submit', function (e) {
                e.preventDefault();
                const form = this;
                const isHome = form.id === 'homeQuoteForm';
                const btn = $(form).find('button[type="submit"]');
                const msgDiv = isHome ? $('#homeQuoteFormMessage') : $('#quoteFormMessage');
                const name = isHome ? $('#homeQuoteName').val() : $('#quoteName').val();
                const email = isHome ? $('#homeQuoteEmail').val() : $('#quoteEmail').val();
                const service = isHome ? $('#homeQuoteService').val() : $('#quoteService').val();
                const message = isHome ? $('#homeQuoteMessage').val() : $('#quoteMessage').val();

                btn.prop('disabled', true).text('Sending...');

                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    form_type: isHome ? 'Home Quote Form' : 'Service Request Form',
                    from_name: name,
                    from_email: email,
                    subject: 'Service Request: ' + (service || 'General'),
                    message: message
                }).then(function () {
                    msgDiv.html('<span style="color: #4CAF50;">✅ Request submitted successfully!</span>');
                    form.reset();
                }).catch(function () {
                    msgDiv.html('<span style="color: #ff6b6b;">Failed to submit. Please try again.</span>');
                }).finally(function () {
                    btn.prop('disabled', false).text(isHome ? 'Submit' : 'Submit Quote Request');
                });
            });
        });
    } else {
        hideSpinner();
    }
})();
