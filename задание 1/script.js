document.addEventListener('DOMContentLoaded', () => {
    // слайдер
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }

    if (prevBtn && nextBtn && slides.length > 0) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }

    // выпадающая навигация
    const dropdownParents = document.querySelectorAll('.has-dropdown');

    dropdownParents.forEach(item => {
        const link = item.querySelector('.nav-link');

        link.addEventListener('click', (e) => {
            e.preventDefault();
            dropdownParents.forEach(other => {
                if (other !== item) other.classList.remove('open');
            });
            item.classList.toggle('open');
        });

        item.addEventListener('mouseenter', () => {
            dropdownParents.forEach(other => {
                if (other !== item) other.classList.remove('open');
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            dropdownParents.forEach(item => item.classList.remove('open'));
        }
    });
});
