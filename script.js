 function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  // Reset error
  errorMsg.textContent = "";

  // Check empty fields
  if (!name || !email || !phone || !message) {
    errorMsg.textContent = "Please fill in all fields.";
    return false;
  }

  // Email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = "Please enter a valid email address.";
    return false;
  }

  // Phone number format check (basic)
  const phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    errorMsg.textContent = "Please enter a 10-digit phone number.";
    return false;
  }

  // All good
  alert("Form submitted successfully!");
  return true;
}
