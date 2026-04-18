// Simple Scroll Effect for Nav
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#121212';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(30, 30, 30, 0.9)';
        nav.style.boxShadow = 'none';
    }
});

const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#nav-links");

hamburger.addEventListener("click", () => {
    // This toggles the X animation
    hamburger.classList.toggle("is-active");
    // This slides the menu in
    navLinks.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("is-active");
    navLinks.classList.remove("active");
}));

// --- SCROLL SPY LOGIC ---
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // Checks if the scroll position is within the section (minus a small offset)
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});