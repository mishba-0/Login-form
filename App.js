document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const emailInput = form.querySelector('input[type="email"]');
    const passwordInput = form.querySelector('input[type="password"]');
    const rememberCheckbox = form.querySelector('#remember');

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Stop form from submitting

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const remember = rememberCheckbox.checked;

        // Simple validation
        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }

        // Basic email format check
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Simulate successful login
        alert(`Login Successful!
Email: ${email}
Remember Me: ${remember ? 'Yes' : 'No'}`);

        // Optionally, redirect or clear form
        // window.location.href = "dashboard.html"; // Example redirect
        // form.reset(); // To clear the form
    });
});