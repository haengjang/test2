document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Gold Calculator Logic
    const goldTypeSelect = document.getElementById('gold-type');
    const weightInput = document.getElementById('weight-value');
    const marketPriceInput = document.getElementById('market-price');
    const resultPrice = document.getElementById('result-price');
    const calcBtn = document.getElementById('calc-btn');
    const unitRadios = document.getElementsByName('unit');

    // Purity Multipliers
    const PURITY_RATES = {
        '24k': 1.0,
        '18k': 0.75,
        '14k': 0.585
    };

    function calculatePrice() {
        const weight = parseFloat(weightInput.value);
        const marketPricePerDon = parseFloat(marketPriceInput.value);
        const purity = goldTypeSelect.value;
        let unit = 'don';

        for (const radio of unitRadios) {
            if (radio.checked) {
                unit = radio.value;
                break;
            }
        }

        if (isNaN(weight) || weight <= 0) {
            alert('올바른 중량을 입력해주세요.');
            return;
        }

        if (isNaN(marketPricePerDon) || marketPricePerDon <= 0) {
            alert('올바른 시세를 입력해주세요.');
            return;
        }

        // Convert everything to "Don" (1 Don = 3.75g)
        let weightInDon = weight;
        if (unit === 'gram') {
            weightInDon = weight / 3.75;
        }

        // Calculate base price
        const basePrice = weightInDon * marketPricePerDon;

        // Apply purity rate
        const finalPrice = basePrice * PURITY_RATES[purity];

        // Format to KRW currency
        const formattedPrice = Math.floor(finalPrice).toLocaleString('ko-KR') + ' 원';

        // Animate result
        resultPrice.style.opacity = '0';
        setTimeout(() => {
            resultPrice.textContent = formattedPrice;
            resultPrice.style.opacity = '1';
        }, 200);
    }

    if (calcBtn) {
        calcBtn.addEventListener('click', calculatePrice);
    }

    // Reservation Form Submission (Mock)
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic validation
            const name = document.getElementById('res-name').value;
            const phone = document.getElementById('res-phone').value;
            const privacy = document.getElementById('res-privacy').checked;

            if (!name || !phone || !privacy) {
                alert('필수 항목을 모두 입력해주세요.');
                return;
            }

            // Mock submission success
            alert('방문 예약이 접수되었습니다.\n담당자가 확인 후 연락드리겠습니다.');
            reservationForm.reset();
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Adjust for fixed header
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Fade-in animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .section-header, .item-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
