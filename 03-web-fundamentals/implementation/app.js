const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginMessage = document.querySelector("#login-message");

const loadResultsButton = document.querySelector("#load-results-button");
const resultStatus = document.querySelector("#result-status");
const resultList = document.querySelector("#result-list");

const saveLocalButton = document.querySelector("#save-local-button");
const saveSessionButton = document.querySelector("#save-session-button");
const setCookieButton = document.querySelector("#set-cookie-button");
const clearStateButton = document.querySelector("#clear-state-button");

const cookieOutput = document.querySelector("#cookie-output");
const localOutput = document.querySelector("#local-output");
const sessionOutput = document.querySelector("#session-output");

function refreshStateOutputs() {
  cookieOutput.textContent = document.cookie || "No cookie set";
  localOutput.textContent = localStorage.getItem("demoTheme") || "No local storage value";
  sessionOutput.textContent = sessionStorage.getItem("draftSearch") || "No session storage value";
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  loginMessage.classList.remove("hidden", "success", "error");

  if (!emailInput.value || passwordInput.value.length < 8) {
    loginMessage.textContent = "Validation failed. Enter an email and a password with at least 8 characters.";
    loginMessage.classList.add("error");
    return;
  }

  loginMessage.textContent = `Welcome ${emailInput.value}. Form submitted successfully.`;
  loginMessage.classList.add("success");
});

loadResultsButton.addEventListener("click", () => {
  resultStatus.textContent = "Loading results...";
  resultList.innerHTML = "";

  setTimeout(() => {
    const results = ["Login test passed", "Search test passed", "Checkout test failed"];

    results.forEach((itemText) => {
      const item = document.createElement("li");
      item.textContent = itemText;
      resultList.appendChild(item);
    });

    resultStatus.textContent = "Results loaded after 2 seconds.";
  }, 2000);
});

saveLocalButton.addEventListener("click", () => {
  localStorage.setItem("demoTheme", "teal");
  refreshStateOutputs();
});

saveSessionButton.addEventListener("click", () => {
  sessionStorage.setItem("draftSearch", "playwright waits");
  refreshStateOutputs();
});

setCookieButton.addEventListener("click", () => {
  document.cookie = "demoUser=sumit; path=/";
  refreshStateOutputs();
});

clearStateButton.addEventListener("click", () => {
  localStorage.removeItem("demoTheme");
  sessionStorage.removeItem("draftSearch");
  document.cookie = "demoUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  refreshStateOutputs();
});

refreshStateOutputs();
