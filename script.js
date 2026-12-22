
const themeButton = document.getElementById("themeButton");

const themeSelect = document.getElementById("themeSelect");

const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

let selectedTheme = localStorage.getItem("theme") || "system";

function applyTheme(theme) {
    const isLight = theme === "light" ||
        (theme === "system" && systemTheme.matches);

    document.body.classList.toggle("light-theme", isLight);
}

applyTheme(selectedTheme);

if (themeSelect) {
    themeSelect.value = selectedTheme;

    themeSelect.addEventListener("change", function() {
        selectedTheme = themeSelect.value;

        localStorage.setItem("theme", selectedTheme);

        applyTheme(selectedTheme);
    });
}

systemTheme.addEventListener("change", function() {
    if (selectedTheme === "system") {
        applyTheme("system");
    }
});


const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");

if (settingsButton && settingsPanel) {

    settingsButton.addEventListener("click", function() {

        const isOpen = settingsPanel.classList.toggle("open");

        settingsButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    document.addEventListener("click", function(event) {

        if (!event.target.closest(".settings-menu")) {
            settingsPanel.classList.remove("open");
            settingsButton.setAttribute("aria-expanded", "false");
        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            settingsPanel.classList.remove("open");
            settingsButton.setAttribute("aria-expanded", "false");
        }

    });

}
