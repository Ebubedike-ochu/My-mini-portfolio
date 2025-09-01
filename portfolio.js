// Navigation taggle
const toggle = document.querySelector('.toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// form email validation
 const signupForm = document.getElementById("signupForm");
  const emailInput = document.getElementById("email");
  const errorMessage = document.getElementById("error-message");

  signupForm.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent immediate submission
    const email = emailInput.value.trim();
    
    // simple regex pattern for emails
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      errorMessage.textContent = "❌ Please enter a valid email address.";
    } else {
      errorMessage.textContent = "";
      alert("✅ Email is valid: " + email);
      // signupForm.submit(); // uncomment this to allow real submission
    }
  });