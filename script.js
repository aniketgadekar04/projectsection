const slider = document.querySelector(".projects-slider");
const dotsContainer = document.querySelector(".slider-dots");
const cards = document.querySelectorAll(".project-card");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

// Create dots based on number of cards
cards.forEach(() => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Update active dot
function updateDots() {
  const cardWidth = cards[0].clientWidth + 20;
  const index = Math.round(slider.scrollLeft / cardWidth);

  dots.forEach((dot) => dot.classList.remove("active"));
  if (dots[index]) dots[index].classList.add("active");
}

updateDots();

// Scroll buttons
nextBtn.onclick = () =>
  slider.scrollBy({ left: cards[0].clientWidth + 20, behavior: "smooth" });
prevBtn.onclick = () =>
  slider.scrollBy({ left: -(cards[0].clientWidth + 20), behavior: "smooth" });

// Update dots on scroll
slider.addEventListener("scroll", updateDots);
