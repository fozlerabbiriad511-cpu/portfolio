const CONFIG = {
  cv: "assets/Fozle_Rabbi_CV.pdf",
  whatsapp: "https://wa.me/8801617594641",
  linkedin: "https://linkedin.com/in/fozlerabbi773",
  github: "https://github.com/fozlerabbiriad511-cpu",
  facebook: "https://www.facebook.com/share/1A41inUCCe/",
  email: "mailto:fozlerabbiriad511@gmail.com",
  phone: "tel:+8801617594641"
};

document.querySelectorAll("[data-link]").forEach((el) => {
  const url = CONFIG[el.dataset.link];
  if (url) el.href = url;
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [
    {input: document.getElementById("name"), error: document.getElementById("nameError"), valid: v => v.trim().length > 0, message: "Please enter your name."},
    {input: document.getElementById("email"), error: document.getElementById("emailError"), valid: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Please enter a valid email address."},
    {input: document.getElementById("message"), error: document.getElementById("messageError"), valid: v => v.trim().length >= 5, message: "Please write at least 5 characters."}
  ];
  let valid = true;
  fields.forEach(({input,error,valid:check,message}) => {
    const ok = check(input.value);
    error.textContent = ok ? "" : message;
    if (!ok) valid = false;
  });
  if (!valid) return;
  const [name,email,message] = fields.map(f => f.input.value.trim());
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  status.textContent = "Opening your email app...";
  window.location.href = `${CONFIG.email}?subject=${subject}&body=${body}`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}
