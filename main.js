document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector('.desc-cards');
  if (!container) return;

  if (container.dataset.cardsAdded === "true") return;
  container.dataset.cardsAdded = "true";

  container.innerHTML = "";

  // مسیر دقیق عکس‌ها مطابق با نام‌هایی که گفتی
  const images = [
    "./IMAGES/emad-8.jpeg",
    "./IMAGES/emad-2.webp",
    "./IMAGES/emad-10.avif",
    "./IMAGES/emad-7.jpeg",
    "./IMAGES/emad-5.png",
    "./IMAGES/suliman.jpeg",
  ];

  // ساخت ۶ کارت با عکس‌های درست
  for (let i = 0; i < 14; i++) {
    const cardHTML = `
      <div class="card">
        <div class="card-cover">
          <div class="main-photo">
            <div class="photo">
              <img src="${images[i]}" alt="Card ${i + 1}">
            </div>
            <div class="like">
              <i class="fa fa-heart" aria-hidden="true"></i>
            </div>
            <div class="price">
              <p>$${30 + i * 2} /night</p>
            </div>
          </div>
        </div>
        <div class="card-content">
          <div class="card-content-area">
            <h3 class="head">Trickle Creek Ranch ${i + 1}</h3>
            <p class="desc">Book unique camping experiences on over 300,000 campsites.</p>
            <button class="readmore sbt-btn">Read more</button>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHTML);
  }

  // ====== ناوبری و انیمیشن ======
  const links = document.querySelectorAll(".section-links");
  const headerContainer = document.querySelector(".header-container");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = document.querySelector(e.target.getAttribute("href"));
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const revealCards = () => {
    const cards = document.querySelectorAll('.card, .card-item');
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  };

  const handleScroll = () => {
    if (window.scrollY > 300) {
      if (headerContainer) headerContainer.style.backgroundColor = "black";
    } else {
      if (headerContainer) headerContainer.style.backgroundColor = "transparent";
    }
    revealCards();
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();
});