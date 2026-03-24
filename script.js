// ── Student Info ──────────────────────────────
const STUDENT = {
  name: "SHASHWAT VERMA",
  rollNo: "23052265"
};

// ── Typewriter for Roll Number ────────────────
function typeRoll(targetEl, text, speed = 80) {
  let i = 0;
  targetEl.textContent = "";
  const timer = setInterval(() => {
    targetEl.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

// ── Generate Barcode Bars ─────────────────────
function generateBarcode(container, seed) {
  const heights = [28, 16, 24, 12, 28, 18, 22, 14, 26, 10,
                   28, 20, 16, 28, 14, 24, 18, 28, 12, 22,
                   28, 16, 20, 28, 14, 26, 18, 28, 12, 24,
                   16, 28, 22, 14, 28, 18, 26, 28, 10, 28];

  // Use rollNo digits to vary bar heights
  const digits = seed.split("").map(Number);
  heights.forEach((h, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    const variation = digits[i % digits.length];
    bar.style.height = `${Math.max(8, h - variation)}px`;
    container.appendChild(bar);
  });
}

// ── Init ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Set name (already in HTML, but driven by JS data)
  const nameEl = document.getElementById("name");
  const [first, last] = STUDENT.name.split(" ");
  nameEl.innerHTML = `${first}<br>${last}`;

  // Typewriter roll number after short delay
  const rollDisplay = document.getElementById("roll-display");
  setTimeout(() => {
    typeRoll(rollDisplay, STUDENT.rollNo, 90);
  }, 900);

  // Barcode
  const barcodeEl = document.getElementById("barcode");
  generateBarcode(barcodeEl, STUDENT.rollNo);

  // Subtle card tilt on mouse move
  const card = document.querySelector(".card");
  document.addEventListener("mousemove", (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    card.style.transform = `
      perspective(800px)
      rotateY(${dx * 5}deg)
      rotateX(${-dy * 4}deg)
    `;
  });

  document.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
  });
});
