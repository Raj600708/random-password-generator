const statusText = document.getElementById('statusText');
const themeToggle = document.getElementById('themeToggle');
const passwordForm = document.getElementById('passwordForm');
const resultField = document.getElementById('result');

passwordForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const length = parseInt(document.getElementById('length').value);
  const includeUppercase = document.getElementById('uppercase').checked;
  const includeLowercase = document.getElementById('lowercase').checked;
  const includeNumbers = document.getElementById('numbers').checked;
  const includeSpecial = document.getElementById('special').checked;

  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSpecial) {
    // Shake form on error
    passwordForm.classList.add('shake');
    statusText.textContent = 'Please select at least one character type!';
    setTimeout(() => {
      passwordForm.classList.remove('shake');
      statusText.textContent = 'Ready to generate password';
    }, 1000);
    return;
  }

  const password = generatePassword(length, includeUppercase, includeLowercase, includeNumbers, includeSpecial);
  resultField.value = password;
  // Fade-in animation for result
  resultField.style.opacity = 0;
  setTimeout(() => {
    resultField.style.opacity = 1;
  }, 50);

  statusText.textContent = 'Password generated successfully!';
});

function generatePassword(length, uppercase, lowercase, numbers, special) {
  let chars = '';
  if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (numbers) chars += '0123456789';
  if (special) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (chars === '') {
    return 'Please select at least one character type.';
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

// Dark mode toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});
