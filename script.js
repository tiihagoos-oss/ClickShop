
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Banner interativo
const banners = [
  {
    title: "SMART WEARABLE.",
    description: "Best Deal Online on smart watches",
    offer: "UP TO 80% OFF",
    icon: "⌚"
  },
  {
    title: "SMARTPHONES.",
    description: "Discover the latest smartphones",
    offer: "UP TO 60% OFF",
    icon: "📱"
  },
  {
    title: "ELECTRONICS.",
    description: "Amazing deals on electronics",
    offer: "UP TO 70% OFF",
    icon: "🎧"
  }
];

let currentBanner = 0;

function updateBanner() {
  const banner = banners[currentBanner];

  document.querySelector(".hero-content h1").textContent = banner.title;
  document.querySelector(".hero-content p").textContent = banner.description;
  document.querySelector(".hero-content h3").textContent = banner.offer;
  document.querySelector(".watch").textContent = banner.icon;
}

document.querySelector(".prev").addEventListener("click", () => {
  currentBanner = (currentBanner - 1 + banners.length) % banners.length;
  updateBanner();
});

document.querySelector(".next").addEventListener("click", () => {
  currentBanner = (currentBanner + 1) % banners.length;
  updateBanner();
});

// Fechar menu ao selecionar uma categoria
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});



const slides = document.querySelectorAll(".banner-slide");
const dots = document.querySelectorAll(".dot");

const next = document.querySelector(".slider-arrow.next");
const prev = document.querySelector(".slider-arrow.prev");

let current = 0;
let timer;

function showSlide(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");

  current = (index + slides.length) % slides.length;

  slides[current].classList.add("active");
  dots[current].classList.add("active");
}

function nextSlide() {
  showSlide(current + 1);
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 4000);
}

next.addEventListener("click", () => {
  nextSlide();
  startTimer();
});

prev.addEventListener("click", () => {
  showSlide(current - 1);
  startTimer();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startTimer();
  });
});

startTimer();
