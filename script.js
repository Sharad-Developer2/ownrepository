const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

menuToggle?.addEventListener("click", () => {
  siteNav?.classList.toggle("menu-open");
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Thanks for subscribing! Check your inbox soon.";
  contactForm.reset();
});
