// Smooth scroll
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Form handler
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();   // prevent refresh
  alert("Thank you! Your information has been submitted.");
  form.reset();
});

// Console greeting
console.log("Welcome!");