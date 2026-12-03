const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};
const strengthRatings = ["Not generated", "Weak", "Fair", "Strong"];
const randomByte = new Uint8Array(1);

const form = document.querySelector("#generator");
const lengthInput = document.querySelector("#length");
const lengthDisplay = document.querySelector("#length-display");
const typeInputs = [...form.querySelectorAll('input[type="checkbox"]')];
const passwordField = document.querySelector("#password");
const copyButton = document.querySelector("#copy");
const strengthMeter = document.querySelector("#strength-meter");
const strengthRating = document.querySelector("#strength-rating");
const statusMessage = document.querySelector("#status");

function randomIndex(size) {
  // Discard the incomplete last bucket to avoid modulo bias.
  const limit = 256 - (256 % size);
  do {
    crypto.getRandomValues(randomByte);
  } while (randomByte[0] >= limit);
  return randomByte[0] % size;
}

function generatePassword(length, sets) {
  const alphabet = sets.join("");
  let password;
  do {
    password = Array.from({ length }, () => alphabet[randomIndex(alphabet.length)]).join("");
    // Redraw the whole password if it omits a selected set, keeping valid outcomes uniform.
  } while (!sets.every((set) => [...password].some((character) => set.includes(character))));
  return password;
}

function getSelectedSets() {
  return typeInputs.filter((input) => input.checked).map((input) => characterSets[input.value]);
}

function setStrength(level) {
  const rating = strengthRatings[level];
  strengthMeter.value = level;
  strengthMeter.setAttribute("aria-valuetext", rating);
  strengthRating.textContent = rating;
}

function showStatus(message, isError = false) {
  statusMessage.classList.toggle("error", isError);
  statusMessage.textContent = message;
}

function handleSettingsChange() {
  lengthDisplay.value = lengthInput.value;
  passwordField.value = "";
  copyButton.disabled = true;
  setStrength(0);

  const hasSelection = getSelectedSets().length > 0;
  showStatus(hasSelection ? "" : "Select at least one character type.", !hasSelection);
}

form.addEventListener("input", handleSettingsChange);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const sets = getSelectedSets();
  if (sets.length === 0) {
    showStatus("Select at least one character type.", true);
    typeInputs[0].focus();
    return;
  }

  if (!globalThis.crypto?.getRandomValues) {
    showStatus("Secure randomness is unavailable in this browser.", true);
    return;
  }

  const length = Number(lengthInput.value);
  const estimate = length * Math.log2(sets.join("").length);
  passwordField.value = generatePassword(length, sets);
  setStrength(estimate < 45 ? 1 : estimate < 80 ? 2 : 3);
  copyButton.disabled = false;
  showStatus("Password generated.");
});

async function writePassword(password) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(password);
      return true;
    } catch {
      // Some local files and embedded previews deny the Clipboard API.
    }
  }

  if (passwordField.value !== password) return false;

  passwordField.focus();
  passwordField.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}

copyButton.addEventListener("click", async () => {
  const password = passwordField.value;
  const copied = await writePassword(password);
  if (passwordField.value !== password) return;

  if (copied) {
    if (document.activeElement === passwordField) copyButton.focus();
    showStatus("Password copied.");
  } else {
    showStatus("Could not copy automatically. The password is selected for manual copying.", true);
  }
});
