// ===== Dynamic FAQ Data =====
const faqData = [
  { question: "How can I reset my password?", answer: "Click on 'Forgot Password' and follow the instructions." },
  { question: "How to contact support?", answer: "You can email us at support@portal.com or use live chat." },
  { question: "Can I change my registered email?", answer: "Yes, go to Account Settings > Edit Profile > Update Email." },
  { question: "Is there a mobile version of the portal?", answer: "Yes! The student portal is mobile-friendly and works on all devices." }
];

// ===== Render FAQs from JSON =====
const faqContainer = document.getElementById('faq-container');
faqData.forEach(item => {
  const faq = document.createElement('div');
  faq.classList.add('faq-card');
  faq.innerHTML = `
    <div class="faq-question">${item.question}<span>+</span></div>
    <div class="faq-answer">${item.answer}</div>
  `;
  faqContainer.appendChild(faq);
});

// ===== Toggle FAQ Answers =====
document.addEventListener('click', e => {
  if (e.target.closest('.faq-card')) {
    const card = e.target.closest('.faq-card');
    card.classList.toggle('active');
    const sign = card.querySelector('span');
    sign.textContent = card.classList.contains('active') ? '-' : '+';
  }
});

// ===== Popup Notification =====
const popup = document.getElementById('popup');
window.addEventListener('load', () => {
  popup.style.display = 'block';
  setTimeout(() => popup.style.display = 'none', 4000);
});

// ===== Image Slider with Buttons + Auto =====
let slideIndex = 0;
let slides = document.getElementsByClassName('slides');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

function showSlides(index) {
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;

  for (let slide of slides) {
    slide.style.display = 'none';
  }
  slides[slideIndex].style.display = 'block';
}
function nextSlide() {
  slideIndex++;
  showSlides(slideIndex);
}
function prevSlide() {
  slideIndex--;
  showSlides(slideIndex);
}

// Auto play
function autoSlide() {
  slideIndex++;
  showSlides(slideIndex);
  setTimeout(autoSlide, 3000);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

showSlides(slideIndex);
autoSlide();

// ===== Theme Switcher =====
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
