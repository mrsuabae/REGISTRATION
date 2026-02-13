document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Clear previous errors
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.remove());

    let isValid = true;

    // Validate first name
    const firstName = document.getElementById('firstName').value.trim();
    if (firstName === '') {
        showError('firstName', 'First name is required.');
        isValid = false;
    }

    // Validate last name
    const lastName = document.getElementById('lastName').value.trim();
    if (lastName === '') {
        showError('lastName', 'Last name is required.');
        isValid = false;
    }

    // Validate email
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address.');
        isValid = false;
    }

    // Validate phone (basic check for digits and length)
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
        showError('phone', 'Please enter a valid 10-digit phone number.');
        isValid = false;
    }

    // Validate gender
    const gender = document.getElementById('gender').value;
    if (gender === '') {
        showError('gender', 'Please select your gender.');
        isValid = false;
    }

    // Validate birthday
    const birthday = document.getElementById('birthday').value;
    if (birthday === '') {
        showError('birthday', 'Birthday is required.');
        isValid = false;
    } else {
        const birthDate = new Date(birthday);
        const today = new Date();
        if (birthDate > today) {
            showError('birthday', 'Birthday cannot be in the future.');
            isValid = false;
        }
    }

    // Validate address
    const address = document.getElementById('address').value.trim();
    if (address === '') {
        showError('address', 'Address is required.');
        isValid = false;
    }

    // Validate password
    const password = document.getElementById('password').value;
    if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters long.');
        isValid = false;
    }

    // Validate confirm password
    const confirmPassword = document.getElementById('confirmPassword').value;
    if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match.');
        isValid = false;
    }

    if (isValid) {
        // Simulate form submission (replace with actual backend call)
        alert('Registration successful!');
        // Here you could send data to a server, e.g., using fetch()
    }
});

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.createElement('div');
    error.className = 'error';
    error.textContent = message;
    field.parentNode.insertBefore(error, field.nextSibling);
}