const images = [
  {
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    title: "Mountain Escape"
  },
  {
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    title: "Forest Path"
  },
  {
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
    title: "Lakeside Cabin"
  },
  {
    url: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
    title: "Golden Sunset"
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    title: "Ocean Breeze"
  }
];

let currentIndex = 0;

const mainImage = document.getElementById("mainImage");
const imageTitle = document.getElementById("imageTitle");
const imageCount = document.getElementById("imageCount");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dotsContainer");
const thumbnailContainer = document.getElementById("thumbnailContainer");

function renderDots() {
  dotsContainer.innerHTML = "";
  images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === currentIndex) dot.classList.add("active");

    dot.addEventListener("click", () => {
      currentIndex = index;
      updateGallery();
    });

    dotsContainer.appendChild(dot);
  });
}

function renderThumbnails() {
  thumbnailContainer.innerHTML = "";
  images.forEach((image, index) => {
    const thumb = document.createElement("img");
    thumb.src = image.url;
    thumb.alt = image.title;
    thumb.classList.add("thumbnail");

    if (index === currentIndex) {
      thumb.classList.add("active");
    }

    thumb.addEventListener("click", () => {
      currentIndex = index;
      updateGallery();
    });

    thumbnailContainer.appendChild(thumb);
  });
}

function updateGallery() {
  mainImage.classList.add("fade");

  setTimeout(() => {
    mainImage.src = images[currentIndex].url;
    mainImage.alt = images[currentIndex].title;
    imageTitle.textContent = images[currentIndex].title;
    imageCount.textContent = `Image ${currentIndex + 1} of ${images.length}`;

    mainImage.classList.remove("fade");
    renderDots();
    renderThumbnails();
  }, 180);
}

function showNextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  updateGallery();
}

function showPrevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateGallery();
}

prevBtn.addEventListener("click", showPrevImage);
nextBtn.addEventListener("click", showNextImage);

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    showNextImage();
  } else if (e.key === "ArrowLeft") {
    showPrevImage();
  }
});

// Optional auto slide every 4 seconds
// setInterval(showNextImage, 4000);

// Initial load
updateGallery();