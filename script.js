const spinner = document.getElementById("spinner");
const container = document.querySelector(".gallery-container");

let isDown = false;
let startX;
let currentRotation = 0;
let previousRotation = 0;

let autoRotate = true;
let animationId;
let rotateSpeed = 0.2;

function animate() {
  if (autoRotate) {
    currentRotation -= rotateSpeed;
    spinner.style.transform = `rotateY(${currentRotation}deg)`;
  }
  animationId = requestAnimationFrame(animate);
}

// Start auto rotation
animate();

container.addEventListener("mousedown", (e) => {
  isDown = true;
  autoRotate = false;
  startX = e.pageX;
  previousRotation = currentRotation;
});

window.addEventListener("mouseup", () => {
  if (isDown) {
    isDown = false;
    autoRotate = true; // Resume rotation
    previousRotation = currentRotation;
  }
});

window.addEventListener("mousemove", (e) => {
  if (!isDown) return;

  // Calculate distance dragged
  const x = e.pageX;
  const walk = (x - startX) * 0.4; // 0.4 is rotation sensitivity

  currentRotation = previousRotation + walk;
  spinner.style.transform = `rotateY(${currentRotation}deg)`;
});

// Touch events for mobile
container.addEventListener(
  "touchstart",
  (e) => {
    isDown = true;
    autoRotate = false;
    startX = e.touches[0].pageX;
    previousRotation = currentRotation;
  },
  { passive: true },
);

window.addEventListener("touchend", () => {
  if (isDown) {
    isDown = false;
    autoRotate = true;
    previousRotation = currentRotation;
  }
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX;
    const walk = (x - startX) * 0.5;
    currentRotation = previousRotation + walk;
    spinner.style.transform = `rotateY(${currentRotation}deg)`;
  },
  { passive: true },
);
