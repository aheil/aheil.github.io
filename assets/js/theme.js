// Theme of the page: "system" follows the device, "light" and "dark" are stored in the browser.
// Loaded in the head, so that data-theme is set before the page is drawn.
const STORAGE_KEY = "theme";
const THEME_ATTR  = "data-theme";
const systemDark  = window.matchMedia("(prefers-color-scheme: dark)");

const themes = {
  LIGHT: "light",
  DARK: "dark",
};

applyChoice();
systemDark.addEventListener("change", applyChoice);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-theme-choice]").forEach((button) =>
    button.addEventListener("click", () => choose(button.dataset.themeChoice))
  );
  markChoice();
});

function getChoice() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return Object.values(themes).includes(saved) ? saved : "system";
}

function choose(choice) {
  if (choice === "system") {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, choice);
  }
  applyChoice();
}

function applyChoice() {
  const choice = getChoice();
  setTheme(choice === "system" ? (systemDark.matches ? themes.DARK : themes.LIGHT) : choice);
  markChoice();
}

function markChoice() {
  document.querySelectorAll("[data-theme-choice]").forEach((button) =>
    button.setAttribute("aria-pressed", button.dataset.themeChoice === getChoice())
  );
}

function toggleTheme() {
  choose(getTheme() === themes.DARK ? themes.LIGHT : themes.DARK);
}

function getTheme() {
  return document.documentElement.getAttribute(THEME_ATTR);
}

function setTheme(value) {
  document.documentElement.setAttribute(THEME_ATTR, value);
}
