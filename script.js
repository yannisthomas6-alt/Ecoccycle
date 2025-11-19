// =======================
// Theme Toggle
// =======================
const toggleButton = document.getElementById('theme-toggle');
toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

// =======================
// Mobile Menu Toggle
// =======================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show-menu');
});

// =======================
// Simple Slider for Homepage
// =======================
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlides() {
    slides.forEach((slide) => slide.style.display = 'none');
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = 'block';
    setTimeout(showSlides, 3000); // Change slide every 3 seconds
}
if (slides.length > 0) {
    showSlides();
}

// =======================
// Form Validation (Enquiry / Contact)
// =======================
const forms = document.querySelectorAll('form');

forms.forEach((form) => {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let valid = true;
        const inputs = form.querySelectorAll('input, textarea');

        inputs.forEach((input) => {
            if (!input.value.trim()) {
                valid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });

        if (valid) {
            alert('Form submitted successfully!');
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
});
