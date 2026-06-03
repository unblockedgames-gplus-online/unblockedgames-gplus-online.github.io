const body = document.body;
const themeToggle = document.getElementById("themeToggle");

/* LOAD SAVED THEME */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

/* TOGGLE THEME */

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    const isDark = body.classList.contains("dark");

    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }

});