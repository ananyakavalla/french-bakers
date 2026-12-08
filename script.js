
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CUSTOMER ENQUIRY FORM

const enquiryForm = document.getElementById("enquiry-form");

// Verify this number and WhatsApp availability with the owner.
const BUSINESS_WHATSAPP = "917799001133";

enquiryForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const message = document.getElementById("customer-message").value.trim();

  if (!name || !phone || !message) {
    alert("Please fill in all the fields.");
    return;
  }

  const whatsappMessage =
    `Hello French Bakers!%0A%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Phone: ${encodeURIComponent(phone)}%0A` +
    `Enquiry: ${encodeURIComponent(message)}`;

  const whatsappURL =
    `https://wa.me/${BUSINESS_WHATSAPP}?text=${whatsappMessage}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
