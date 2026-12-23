const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const studentName = document.getElementById("name").value.trim();
  message.textContent = `Thank you, ${studentName}! The demo form was submitted successfully.`;
  form.reset();
});
