
const book = document.getElementById("book");
const pages = Array.from(book.querySelectorAll(".page"));

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const currentPageLabel = document.getElementById("currentPage");
const totalPagesLabel = document.getElementById("totalPages");

let currentIndex = 0;
let isAnimating = false;

// Automatically count all pages.
totalPagesLabel.textContent = `${pages.length} pages`;

function getPageName(index) {
  return index === 0 ? "Cover" : `Page ${index}`;
}

function showPage(nextIndex) {
  if (
    isAnimating ||
    nextIndex < 0 ||
    nextIndex >= pages.length ||
    nextIndex === currentIndex
  ) return;

  isAnimating = true;

  const current = pages[currentIndex];
  const next = pages[nextIndex];

  current.classList.remove("active");
  current.classList.add("turn-out");

  window.setTimeout(() => {
    current.classList.remove("turn-out");
    next.classList.add("active");

    currentIndex = nextIndex;
    updateControls();

    window.setTimeout(() => {
      isAnimating = false;
    }, 420);

  }, 180);
}

function updateControls() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === pages.length - 1;

  currentPageLabel.textContent = getPageName(currentIndex);
}

prevBtn.addEventListener("click", () => {
  showPage(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
  showPage(currentIndex + 1);
});

// Keyboard navigation.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    showPage(currentIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    showPage(currentIndex - 1);
  }
});

// Touch screen navigation.
let touchStartX = 0;

book.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

book.addEventListener("touchend", (event) => {
  const difference =
    event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(difference) > 55) {
    showPage(
      difference < 0
        ? currentIndex + 1
        : currentIndex - 1
    );
  }
}, { passive: true });

updateControls();
