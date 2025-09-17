// Mobile Navigation Toggle
function toggleMenu() {
  const navMenu = document.querySelector(".nav-menu");
  navMenu.classList.toggle("active");
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    // Close mobile menu if open
    const navMenu = document.querySelector(".nav-menu");
    navMenu.classList.remove("active");
  });
});

// Contact Form Submission
function handleSubmit(event) {
  event.preventDefault();

  // Get form data
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  // Simple validation
  if (!data.name || !data.phone || !data.service || !data.message) {
    alert("Please fill in all required fields.");
    return;
  }
  const telegramMessage = `Name: ${data.name}\nPhone: ${data.phone}\nCompany: ${
    data.company || "N/A"
  }\nService: ${data.service}\nMessage: ${data.message}`;
  const encodedMessage = encodeURIComponent(telegramMessage);

  const telegramPhoneNumber = "+251921878712";
  const telegramURL = `https://t.me/${telegramPhoneNumber}?text=${encodedMessage}`;
  window.open(telegramURL, "_blank");
  console.log("Form submitted:", data);
  alert("Opening Telegram chat with your message!");
  event.target.reset();
}

// Header Background on Scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.backgroundColor = "#0c241c";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.backgroundColor = "#0c241c";
    header.style.backdropFilter = "none";
  }
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(
    ".service-card, .portfolio-item, .one-time-card"
  );

  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.3s ease";

  // Fade in page
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});
