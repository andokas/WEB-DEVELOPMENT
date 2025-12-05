const form = document.getElementById('signupForm');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const passwordError = document.getElementById('passwordError');

confirmPassword.addEventListener('input', function() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match');
    } else {
        confirmPassword.setCustomValidity('');
    }
});

password.addEventListener('input', function() {
    if (password.value !== confirmPassword.value && confirmPassword.value !== '') {
        confirmPassword.setCustomValidity('Passwords do not match');
    } else {
        confirmPassword.setCustomValidity('');
    }
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (form.checkValidity()) {
        alert('Account created successfully!');
        form.reset();
    }
});