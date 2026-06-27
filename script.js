/* ============================================================
   JAVASCRIPT IMAGE GALLERY — script.js
   Concepts demonstrated:
     ✅ Arrays          — imageData stores all images
     ✅ Loops           — forEach builds thumbnails
     ✅ Functions       — showImage(), updateCounter(), etc.
     ✅ Conditionals    — boundary checks, theme checks
     ✅ Event Listeners — click, keydown
     ✅ DOM Manipulation — createElement, classList, textContent
   ============================================================ */

/* ── 1. DATA: Array of image objects ─────────────────────────
   Each object stores:
     - src  : URL of the image (picsum.photos — royalty-free)
     - alt  : accessible description
   We use unique IDs in the URL so each image is different.
   ─────────────────────────────────────────────────────────── */
const imageData = [
  { src: "https://picsum.photos/seed/gallery1/900/600",  alt: "Serene mountain landscape at sunrise" },
  { src: "https://picsum.photos/seed/gallery2/900/600",  alt: "Tropical beach with turquoise water" },
  { src: "https://picsum.photos/seed/gallery3/900/600",  alt: "Dense misty forest path" },
  { src: "https://picsum.photos/seed/gallery4/900/600",  alt: "Cityscape at golden hour" },
  { src: "https://picsum.photos/seed/gallery5/900/600",  alt: "Wild desert dunes at dusk" },
  { src: "https://picsum.photos/seed/gallery6/900/600",  alt: "Snow-capped alpine peaks" },
  { src: "https://picsum.photos/seed/gallery7/900/600",  alt: "Rolling countryside meadow" },
  { src: "https://picsum.photos/seed/gallery8/900/600",  alt: "Crashing ocean waves at sunset" },
  { src: "https://picsum.photos/seed/gallery9/900/600",  alt: "Autumn foliage in a quiet park" },
  { src: "https://picsum.photos/seed/gallery10/900/600", alt: "Starry sky over a calm lake" },
];

/* ── 2. STATE: Track the currently displayed image index ─────
   currentIndex tells us which image (0–9) is shown right now.
   ─────────────────────────────────────────────────────────── */
let currentIndex = 0; // Start at the first image (index 0)

/* ── 3. DOM REFERENCES: Grab elements once, reuse them ───────
   It's efficient to query the DOM once and store the result.
   ─────────────────────────────────────────────────────────── */
const featuredImg    = document.getElementById("featured-img");
const fadeOverlay    = document.getElementById("fade-overlay");
const imageCounter   = document.getElementById("image-counter");
const thumbnailsGrid = document.getElementById("thumbnails-grid");
const prevBtn        = document.getElementById("prev-btn");
const nextBtn        = document.getElementById("next-btn");
const themeToggle    = document.getElementById("theme-toggle");

/* We'll also keep a reference to all thumb <img> elements once built */
let thumbElements = []; // Empty array — filled by buildThumbnails()

/* ── 4. FUNCTION: Build thumbnail images using a loop ────────
   Instead of writing 10 <img> tags by hand in HTML, we use
   JavaScript to create and insert them dynamically.
   ─────────────────────────────────────────────────────────── */
function buildThumbnails() {
  // Loop through every item in the imageData array
  imageData.forEach(function(image, index) {

    // Create a new <img> element in memory
    const thumb = document.createElement("img");

    // Set its attributes
    thumb.src       = image.src.replace("900/600", "400/400"); // square crop for thumbs
    thumb.alt       = image.alt;
    thumb.className = "thumb";
    thumb.setAttribute("tabindex", "0");           // make keyboard-focusable
    thumb.setAttribute("role", "button");          // accessibility hint
    thumb.setAttribute("aria-label", `View: ${image.alt}`);

    // Add a click event listener to each thumbnail
    // When clicked, show that image as the featured image
    thumb.addEventListener("click", function() {
      showImage(index); // pass the index of this thumbnail
    });

    // Also support keyboard: pressing Enter on a focused thumb triggers click
    thumb.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showImage(index);
      }
    });

    // Append the new <img> into the grid on the page
    thumbnailsGrid.appendChild(thumb);

    // Store a reference so we can highlight the active one later
    thumbElements.push(thumb);
  });
}

/* ── 5. FUNCTION: Update the image counter text ──────────────
   e.g. shows "Image 3 of 10"
   ─────────────────────────────────────────────────────────── */
function updateCounter(index) {
  // index is 0-based, but we show 1-based to users
  imageCounter.textContent = `Image ${index + 1} of ${imageData.length}`;
}

/* ── 6. FUNCTION: Highlight the active thumbnail ─────────────
   Adds the "active" CSS class to the selected thumb,
   removes it from all others.
   ─────────────────────────────────────────────────────────── */
function updateActiveThumbnail(activeIndex) {
  // Loop over all thumbnail elements
  thumbElements.forEach(function(thumb, i) {
    // Conditional: is this the one that was selected?
    if (i === activeIndex) {
      thumb.classList.add("active");    // highlight it
      // Scroll the active thumbnail into view smoothly
      thumb.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    } else {
      thumb.classList.remove("active"); // unhighlight others
    }
  });
}

/* ── 7. FUNCTION: Show a specific image (the main function) ──
   This is called whenever:
     - A thumbnail is clicked
     - Prev/Next button is clicked
     - Arrow key is pressed
   ─────────────────────────────────────────────────────────── */
function showImage(index) {
  // Guard: if the index is out of range, do nothing
  // (This shouldn't happen, but it's good defensive coding)
  if (index < 0 || index >= imageData.length) return;

  // Update global state
  currentIndex = index;

  /* Smooth fade animation:
     1. Trigger the overlay to fade IN (makes the image "disappear")
     2. After a short delay, swap the image source
     3. Then fade the overlay back OUT (new image "appears") */
  fadeOverlay.classList.add("fading");

  setTimeout(function() {
    // Swap the featured image source and alt text
    featuredImg.src = imageData[currentIndex].src;
    featuredImg.alt = imageData[currentIndex].alt;

    // Start fading the overlay back out
    fadeOverlay.classList.remove("fading");
  }, 200); // 200ms matches the CSS transition duration

  // Update counter and active thumbnail (these don't need the delay)
  updateCounter(currentIndex);
  updateActiveThumbnail(currentIndex);
}

/* ── 8. FUNCTION: Show the previous image ────────────────────
   Decrements the index with wrapping (wraps to last image).
   ─────────────────────────────────────────────────────────── */
function showPrev() {
  // Conditional: if we're at the first image, wrap to the last
  const prevIndex = (currentIndex === 0) ? imageData.length - 1 : currentIndex - 1;
  showImage(prevIndex);
}

/* ── 9. FUNCTION: Show the next image ────────────────────────
   Increments the index with wrapping (wraps to first image).
   ─────────────────────────────────────────────────────────── */
function showNext() {
  // Conditional: if we're at the last image, wrap to the first
  const nextIndex = (currentIndex === imageData.length - 1) ? 0 : currentIndex + 1;
  showImage(nextIndex);
}

/* ── 10. FUNCTION: Toggle dark / light mode ──────────────────
   Adds or removes "dark-mode" class on <body>.
   CSS variables handle all the colour switching.
   ─────────────────────────────────────────────────────────── */
function toggleTheme() {
  const body      = document.body;
  const icon      = themeToggle.querySelector(".theme-icon");
  const label     = themeToggle.querySelector(".theme-label");
  const isDark    = body.classList.contains("dark-mode");

  // Conditional: toggle the class and update button text
  if (isDark) {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    icon.textContent  = "🌙";
    label.textContent = "Dark Mode";
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    icon.textContent  = "☀️";
    label.textContent = "Light Mode";
  }
}

/* ── 11. EVENT LISTENERS ─────────────────────────────────────
   Wire up all interactive elements.
   ─────────────────────────────────────────────────────────── */

// Prev and Next buttons
prevBtn.addEventListener("click", showPrev);
nextBtn.addEventListener("click", showNext);

// Dark mode toggle button
themeToggle.addEventListener("click", toggleTheme);

// Keyboard navigation (Left Arrow = Prev, Right Arrow = Next)
document.addEventListener("keydown", function(event) {
  // Conditional: check which key was pressed
  if (event.key === "ArrowLeft") {
    showPrev();
  } else if (event.key === "ArrowRight") {
    showNext();
  }
});

/* ── 12. INITIALISE THE GALLERY ──────────────────────────────
   Run setup steps when the page first loads.
   ─────────────────────────────────────────────────────────── */
function init() {
  buildThumbnails();  // Create all thumbnail <img> elements with a loop
  showImage(0);       // Display the first image as the featured image
}

// Kick everything off!
init();