"use strict";

const loader = document.querySelector(".page-loader");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function hideLoader() {
  if (loader) loader.classList.add("is-hidden");
}

window.addEventListener("load", hideLoader, { once: true });
window.setTimeout(hideLoader, 1800);

if (menuToggle && navLinks) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal, .skill-card").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("is-visible");
});

const phrases = ["the modern web", "full-stack projects", "thoughtful interfaces", "learning something new"];
const typingText = document.querySelector(".typing-text");
let phraseIndex = 0;
if (typingText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingText.textContent = phrases[phraseIndex];
  }, 2400);
}

const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const observedSections = navAnchors
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
        link.classList.toggle("is-active", active);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

function updateBackToTop() {
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-error");

    if (!contactForm.reportValidity()) {
      formStatus.textContent = "Please complete each field with a valid email address.";
      formStatus.classList.add("is-error");
      return;
    }

    const data = new FormData(contactForm);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const subject = String(data.get("subject")).trim();
    const message = String(data.get("message")).trim();

    if (![name, email, subject, message].every(Boolean)) {
      formStatus.textContent = "Please complete each field before continuing.";
      formStatus.classList.add("is-error");
      return;
    }

    const body = `Hi Sri Varsha,\n\n${message}\n\nBest,\n${name}\n${email}`;
    const mailto = `mailto:vsri78992@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Opening your email app with your message ready to send.";
    window.location.href = mailto;
  });
}
