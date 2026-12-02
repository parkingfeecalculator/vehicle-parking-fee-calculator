const form = document.querySelector("#parking-form");
const vehicleInput = document.querySelector("#vehicle-name");
const entryInput = document.querySelector("#entry-time");
const exitInput = document.querySelector("#exit-time");
const firstRateInput = document.querySelector("#first-hour-rate");
const extraRateInput = document.querySelector("#extra-hour-rate");
const feeResult = document.querySelector("#fee-result");
const resultMessage = document.querySelector("#result-message");
const durationResult = document.querySelector("#duration-result");
const hoursResult = document.querySelector("#hours-result");
const vehicleResult = document.querySelector("#vehicle-result");
const errorMessage = document.querySelector("#error-message");
const installButton = document.querySelector("#install-button");
const connectionStatus = document.querySelector("#connection-status");

const peso = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });
let installPrompt = null;

function minutesFromTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${remainingMinutes} min`;
  if (remainingMinutes === 0) return `${hours} hr`;
  return `${hours} hr ${remainingMinutes} min`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.hidden = true;

  const entry = entryInput.value;
  const exit = exitInput.value;
  const firstRate = Number(firstRateInput.value);
  const extraRate = Number(extraRateInput.value);

  if (!entry || !exit) {
    errorMessage.textContent = "Please enter both the entry and exit times.";
    errorMessage.hidden = false;
    return;
  }

  if (!Number.isFinite(firstRate) || !Number.isFinite(extraRate) || firstRate < 0 || extraRate < 0) {
    errorMessage.textContent = "Parking rates must be zero or greater.";
    errorMessage.hidden = false;
    return;
  }

  const entryMinutes = minutesFromTime(entry);
  let exitMinutes = minutesFromTime(exit);
  if (exitMinutes < entryMinutes) exitMinutes += 24 * 60;
  const duration = exitMinutes - entryMinutes;

  if (duration === 0) {
    errorMessage.textContent = "Entry and exit times cannot be the same. Enter a different exit time.";
    errorMessage.hidden = false;
    return;
  }

  const billedHours = Math.ceil(duration / 60);
  const fee = firstRate + Math.max(0, billedHours - 1) * extraRate;
  const vehicle = vehicleInput.value.trim() || "Not provided";

  feeResult.textContent = peso.format(fee);
  resultMessage.textContent = `Estimated charge for ${vehicleInput.value.trim() || "your vehicle"}.`;
  durationResult.textContent = formatDuration(duration);
  hoursResult.textContent = `${billedHours} ${billedHours === 1 ? "hour" : "hours"}`;
  vehicleResult.textContent = vehicle;
});

function updateConnection() {
  const online = navigator.onLine;
  connectionStatus.classList.toggle("online", online);
  connectionStatus.classList.toggle("offline", !online);
  connectionStatus.lastChild.textContent = online ? " Online" : " Offline mode";
}

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    alert("To install, use your browser menu and choose Install app or Add to Home Screen.");
    return;
  }
  await installPrompt.prompt();
  installPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installButton.textContent = "App installed";
  installButton.disabled = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline support could not start:", error);
    });
  });
}

updateConnection();
