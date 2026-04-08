const button = document.querySelector("button");
const h1 = document.querySelector("h1");

let clickCount = 0;

const messages = [
  "Welcome to CB06 ! 🎉",
  "Yyyyssine Nostra 🔥",
  "Keep clicking bro 😂",
  "Safi 3awd mra 💀",
  "CB06 always 💪",
];

button.addEventListener("click", () => {
  clickCount++;

  // Change message based on click count
  const msg = messages[clickCount % messages.length];
  alert(msg);

  // Button shake animation
  button.style.transform = "scale(0.95)";
  setTimeout(() => {
    button.style.transform = "scale(1)";
  }, 150);

  // Change h1 color randomly
  const colors = ["#007BFF", "#e63946", "#2a9d8f", "#e76f51", "#8338ec"];
  h1.style.color = colors[clickCount % colors.length];
  h1.style.transition = "color 0.4s ease";

  // Confetti-style dots
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement("div");
    dot.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 100}vh;
      pointer-events: none;
      z-index: 9999;
      animation: fadeOut 0.8s ease forwards;
    `;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 800);
  }
});

// Add fadeOut keyframe dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeOut {
    0%   { opacity: 1; transform: scale(1) translateY(0); }
    100% { opacity: 0; transform: scale(0.3) translateY(-30px); }
  }
  button {
    transition: transform 0.15s ease, background-color 0.3s ease;
  }
  button:hover {
    background-color: #0056d2;
  }
`;
document.head.appendChild(style);
