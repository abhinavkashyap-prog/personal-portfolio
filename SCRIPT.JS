// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const errorMsg = document.getElementById("email-error");

contactForm.addEventListener("submit", (event) => {
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    event.preventDefault();
    errorMsg.textContent = "Email field cannot be empty.";
    errorMsg.style.display = "block";
  } else if (!emailPattern.test(emailValue)) {
    event.preventDefault();
    errorMsg.textContent = "Please enter a valid email address (e.g., name@example.com).";
    errorMsg.style.display = "block";
  } else {
    errorMsg.style.display = "none";
  }
});

// 3. Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
