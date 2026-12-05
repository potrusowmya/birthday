
// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});


// LIVE BIRTHDAY COUNTDOWN
function updateCountdown() {

  const now = new Date();

  let year = now.getFullYear();

  // December 26 target
  let birthday = new Date(year, 11, 26, 0, 0, 0);

  const isBirthday =
    now.getMonth() === 11 && now.getDate() === 26;

  // If December 26 has passed, calculate next year
  if (now > birthday && !isBirthday) {
    birthday = new Date(year + 1, 11, 26, 0, 0, 0);
  }

  const difference = birthday - now;

  if (isBirthday) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.getElementById("countdownMessage").textContent =
      "Happy Birthday, my love! Today is all about YOU! ❤️";

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// BIRTHDAY WISH BUTTON
const celebrateBtn = document.getElementById("celebrateBtn");
const hiddenWish = document.getElementById("hiddenWish");

celebrateBtn.addEventListener("click", () => {

  hiddenWish.classList.toggle("show");

  celebrateBtn.textContent =
    hiddenWish.classList.contains("show")
      ? "A wish, just for you ❤️"
      : "Tap for a birthday wish ✨";

  // Floating hearts celebration
  for (let i = 0; i < 25; i++) {

    const heart = document.createElement("span");

    heart.textContent =
      Math.random() > 0.5 ? "♥" : "✦";

    heart.className = "confetti-heart";

    heart.style.left =
      `${10 + Math.random() * 80}%`;

    heart.style.animationDelay =
      `${Math.random() * 0.7}s`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 2500);
  }

});


// EXTRA SPARKLE ON MOUSE MOVEMENT
document.addEventListener("mousemove", (event) => {

  if (Math.random() > 0.94) {

    const sparkle = document.createElement("span");

    sparkle.textContent = "✦";
    sparkle.style.position = "fixed";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";
    sparkle.style.color = "#f3b6ca";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "20";
    sparkle.style.animation = "float-up 1.5s ease-out forwards";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1600);
  }



// HERO PHOTO LIGHTBOX
const mainPhoto = document.getElementById("mainPhoto");
const lightbox = document.getElementById("lightbox");
const closeLightbox = document.getElementById("closeLightbox");

mainPhoto.addEventListener("click", () => {
  const photo = mainPhoto.querySelector("img");

  if (photo && photo.complete && photo.naturalWidth > 0) {
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }
});

function closePhoto() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", closePhoto);

// Click outside image to close
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closePhoto();
  }
});

// ESC key to close
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePhoto();
  }
});
// const celebrateBtn = document.getElementById("celebrateBtn");
// const wishPopup = document.getElementById("wishPopup");
// const wishClose = document.getElementById("wishClose");

// celebrateBtn.addEventListener("click", () => {
//   wishPopup.classList.add("active");
//   document.body.style.overflow = "hidden";
// });

// function closeWishPopup() {
//   wishPopup.classList.remove("active");
//   document.body.style.overflow = "";
// }

// wishClose.addEventListener("click", closeWishPopup);

// wishPopup.addEventListener("click", (event) => {
//   if (event.target === wishPopup) {
//     closeWishPopup();
//   }
// });

// document.addEventListener("keydown", (event) => {
//   if (event.key === "Escape") {
//     closeWishPopup();
//   }
// });


const celebrateBtn = document.getElementById("celebrateBtn");
const cakePopup = document.getElementById("cakePopup");
const cakeClose = document.getElementById("cakeClose");
const blowButton = document.getElementById("blowButton");
const blowInstruction = document.getElementById("blowInstruction");

celebrateBtn.addEventListener("click", () => {
  cakePopup.classList.remove("blown");
  blowInstruction.style.display = "block";
  blowButton.style.display = "inline-block";

  cakePopup.classList.add("active");
  document.body.style.overflow = "hidden";
});

blowButton.addEventListener("click", () => {
  cakePopup.classList.add("blown");
});

function closeCakePopup() {
  cakePopup.classList.remove("active");
  document.body.style.overflow = "";
}

cakeClose.addEventListener("click", closeCakePopup);

cakePopup.addEventListener("click", (event) => {
  if (event.target === cakePopup) {
    closeCakePopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCakePopup();
  }
});

});
