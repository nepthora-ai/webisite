document.getElementById("year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Floating particles ---------- */

if (!reduceMotion) {
  const field = document.getElementById("particles");
  const count = window.innerWidth < 600 ? 14 : 26;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const size = 2 + Math.random() * 3;
    const duration = 12 + Math.random() * 10;
    const delay = Math.random() * duration;
    const drift = (Math.random() - 0.5) * 120;
    const peak = 0.25 + Math.random() * 0.4;

    p.style.left = `${Math.random() * 100}%`;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.setProperty("--drift", `${drift}px`);
    p.style.setProperty("--peak", peak);
    p.style.animation = `rise ${duration}s linear ${delay}s infinite`;

    field.appendChild(p);
  }
}

/* ---------- Mouse-reactive spotlight ---------- */

if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const spotlight = document.getElementById("spotlight");
  window.addEventListener("pointermove", (event) => {
    spotlight.style.setProperty("--mx", `${event.clientX}px`);
    spotlight.style.setProperty("--my", `${event.clientY}px`);
  });
}

/* ---------- Think / Act / Resolve cue-light sequence ---------- */

if (!reduceMotion) {
  const words = document.querySelectorAll(".eyebrow__word");
  let active = 0;

  const light = () => {
    words.forEach((w) => w.classList.remove("is-lit"));
    words[active].classList.add("is-lit");
    active = (active + 1) % words.length;
  };

  light();
  setInterval(light, 1500);
} else {
  document.querySelectorAll(".eyebrow__word").forEach((w) => w.classList.add("is-lit"));
}

/* ---------- Notify form ---------- */

const form = document.getElementById("notify-form");
const status = document.getElementById("notify-status");
const input = document.getElementById("email");
const button = document.getElementById("notify-button");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = input.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    status.removeAttribute("data-state");
    status.dataset.state = "error";
    status.textContent = "Please enter a valid email address.";
    return;
  }

  // Wire this up to your email provider of choice (e.g. Mailchimp, ConvertKit,
  // Formspree, a serverless function) by posting `email` to its endpoint here.
  input.disabled = true;
  button.disabled = true;
  button.querySelector(".notify__button-label").textContent = "Added";

  status.removeAttribute("data-state");
  status.innerHTML =
    '<svg class="notify__status-check" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4.5" stroke="#D9B26F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Thank you — we\'ll be in touch.';
});
