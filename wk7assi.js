/* ===============================
   PART 2: Functions, Scope, Parameters & Return
   =============================== */

// Global variable
const pi = 3.14159;

// Function with parameters & return value
function calculateCircleArea(radius) {
  // Local scope variable
  let area = pi * radius * radius;
  return area;
}

// Function to update DOM with calculation
function showCircleArea(radius) {
  let result = calculateCircleArea(radius);
  document.getElementById("calcResult").innerText = 
    `The area of a circle with radius ${radius} is: ${result.toFixed(2)}`;
}

// Event listener
document.getElementById("calcBtn").addEventListener("click", () => {
  showCircleArea(5); // Pass parameter
});

/* ===============================
   PART 3: Combining JS + CSS Animations
   =============================== */

// Function to toggle animation
function toggleAnimation(elementId) {
  let box = document.getElementById(elementId) || document.querySelector("." + elementId);
  box.classList.toggle("animate");
}

// Event listener for button
document.getElementById("triggerBox").addEventListener("click", () => {
  toggleAnimation("js-box");
});
