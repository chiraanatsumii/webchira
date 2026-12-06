const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const topbar = document.querySelector(".topbar");
const hero = document.querySelector(".hero");
const profileFrame = document.querySelector(".profile-frame");
const profilePhoto = document.querySelector(".profile-photo");

function setMenuOpen(isOpen) {
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.querySelector("#year").textContent = new Date().getFullYear();

function showProfilePhoto() {
  profileFrame.classList.toggle("has-photo", profilePhoto.naturalWidth > 0);
}

profilePhoto.addEventListener("load", showProfilePhoto);
profilePhoto.addEventListener("error", showProfilePhoto);
if (profilePhoto.complete) showProfilePhoto();

const heroObserver = new IntersectionObserver(
  ([entry]) => topbar.classList.toggle("is-light", !entry.isIntersecting),
  { threshold: 0.08 },
);
heroObserver.observe(hero);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll(".skill-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") !== "true";
    const card = toggle.closest(".skill-card");
    const description = document.getElementById(toggle.getAttribute("aria-controls"));

    toggle.setAttribute("aria-expanded", String(isExpanded));
    description.setAttribute("aria-hidden", String(!isExpanded));
    card.classList.toggle("is-expanded", isExpanded);
  });
});

document.querySelectorAll(".project-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") !== "true";
    const card = toggle.closest(".project-card");
    const description = document.getElementById(toggle.getAttribute("aria-controls"));

    toggle.setAttribute("aria-expanded", String(isExpanded));
    description.setAttribute("aria-hidden", String(!isExpanded));
    card.classList.toggle("is-expanded", isExpanded);
  });
});
