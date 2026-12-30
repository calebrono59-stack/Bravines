// Change this to your email address
const MY_EMAIL = "you@example.com";

document.getElementById("year").textContent = new Date().getFullYear();

// Opens the visitor's email app with the message filled in
document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  const subject = encodeURIComponent("Portfolio message from " + name);
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
});