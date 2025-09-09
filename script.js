// Simple client-side validation + small UI niceties

const form = document.getElementById('registerForm');
const pwToggle = document.querySelector('.pw-toggle');
const passwordField = document.getElementById('password');

pwToggle.addEventListener('click', () => {
  if (passwordField.type === 'password') {
    passwordField.type = 'text';
    pwToggle.textContent = 'Hide';
  } else {
    passwordField.type = 'password';
    pwToggle.textContent = 'Show';
  }
});

function setError(el, message) {
  const small = el.querySelector('.error') || el.closest('.field').querySelector('.error');
  if (small) small.textContent = message;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(s => s.textContent = '');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const username = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const role = document.getElementById('role');

  let ok = true;

  if (!username.value || username.value.trim().length < 3) {
    setError(username.parentElement, 'Enter a valid username (min 3 chars)');
    ok = false;
  }

  if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
    setError(email.parentElement, 'Enter a valid email');
    ok = false;
  }

  if (!password.value || password.value.length < 6) {
    setError(password.parentElement, 'Password must be at least 6 characters');
    ok = false;
  }

  if (!role.value) {
    setError(role.parentElement, 'Select a role');
    ok = false;
  }

  if (!ok) return;

  // Build payload (demo). Replace with real API call.
  const payload = {
    username: username.value.trim(),
    email: email.value.trim(),
    password: password.value,
    role: role.value,
  };

  // Demo: show success then reset
  alert('Registration successful! (Demo)');
  form.reset();
});