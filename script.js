const passwordField = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  const length = lengthSlider.value;
  const upper = document.getElementById("uppercase").checked;
  const lower = document.getElementById("lowercase").checked;
  const number = document.getElementById("numbers").checked;
  const symbol = document.getElementById("symbols").checked;
  const personal = document.getElementById("personal").value;

  if (!upper && !lower && !number && !symbol) {
    alert("Select at least one option!");
    return;
  }

  let chars = "";
  if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
  if (number) chars += "0123456789";
  if (symbol) chars += "!@#$%^&*";

  let password = "";

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // 🔒 Securely mix personal keyword
  if (personal) {
    let transformed = personal
      .split("")
      .map(c => String.fromCharCode(c.charCodeAt(0) + 2)) // obfuscate
      .join("");

    password += transformed;
    password = shuffle(password);
    password = password.substring(0, length);
  }

  passwordField.value = password;
  checkStrength(password);
}

function shuffle(str) {
  return str.split("").sort(() => Math.random() - 0.5).join("");
}

function copyPassword() {
  navigator.clipboard.writeText(passwordField.value);
 passwordField.select();
document.execCommand("copy");

document.getElementById("strength").textContent = "Copied!";
}

function resetFields() {
  passwordField.value = "";
  document.getElementById("personal").value = "";
  document.getElementById("strength").textContent = "Strength: -";
}

function checkStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  let result = "Weak";
  if (strength >= 4) result = "Medium";
  if (strength >= 5) result = "Strong";

  document.getElementById("strength").textContent = "Strength: " + result;
}
const strengthText = document.getElementById("strength");

strengthText.className = "";
if (result === "Weak") strengthText.classList.add("weak");
if (result === "Medium") strengthText.classList.add("medium");
if (result === "Strong") strengthText.classList.add("strong");