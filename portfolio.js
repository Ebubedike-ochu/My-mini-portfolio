// Navigation taggle
    const toggleBtn = document.getElementById("toggleBtn");
    const navLinks = document.getElementById("navLinks");



    // Check screen size and update navbar
    function handleResize() {
      if (window.innerWidth <= 768) {
        toggleBtn.style.display = "block";
        navLinks.classList.add("collapsed");
        navLinks.style.display = "none";
      } else {
        toggleBtn.style.display = "none";
        navLinks.classList.remove("collapsed");
        navLinks.style.display = "flex";
      }
    }

    toggleBtn.addEventListener("click", () => {
      if (navLinks.style.display === "none") {
        navLinks.style.display = "flex";
      } else {
        navLinks.style.display = "none";
      }
    });

    window.addEventListener("resize", handleResize);
    window.addEventListener("load", handleResize);



// form email validation
document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault(); // prevent default form submit

    let nameField = document.getElementById("name");
    let emailField = document.getElementById("email");
    let messageField = document.getElementById("message");
    let feedback = document.getElementById("feedback");

    let name = nameField.value.trim();
    let email = emailField.value.trim();
    let msg = messageField.value.trim();

    // Email validation regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      feedback.textContent = "❌ Please enter your name.";
      feedback.style.color = "red";
    } else if (!emailPattern.test(email)) {
      feedback.textContent = "❌ Please enter a valid email address.";
      feedback.style.color = "red";
    } else if (msg === "") {
      feedback.textContent = "❌ Please enter your message.";
      feedback.style.color = "red";
    } else {
      feedback.textContent = "✅ Success! Your message has been submitted.";
      feedback.style.color = "green";

      // Clear fields
      nameField.value = "";
      emailField.value = "";
      messageField.value = "";

      // Hide message after 3 seconds
      setTimeout(() => {
        feedback.textContent = "";
      }, 3000);
    }
  });