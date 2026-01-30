const hiddenValue = Math.floor(Math.random() * 100) + 1;
let failedAttempts = [];
let seconds = 60;
let finished = false;

const input = document.getElementById("numberInput");
const button = document.getElementById("checkBtn");
const feedback = document.getElementById("feedback");
const log = document.getElementById("log");
const clock = document.getElementById("clock");
const panel = document.querySelector(".panel");

const timer = setInterval(() => {
    if (seconds > 0) {
        seconds--;
        clock.textContent = `⏱️ ${seconds}`;
    } else {
        clearInterval(timer);
        endSession(false);
    }
}, 1000);

function analyze() {
    if (finished) return;

    const value = Number(input.value);
    if (!value || value < 1 || value > 100) {
        feedback.textContent = "⚠️ Valor inválido";
        return;
    }

    const diff = Math.abs(hiddenValue - value);
    failedAttempts.push(value);
    log.textContent = "Intentos: " + failedAttempts.join(", ");

    panel.className = "panel";

    if (diff === 0) {
        feedback.textContent = "🧬 ¡Número identificado!";
        panel.classList.add("success");
        endSession(true);
    }
    else if (diff <= 5) {
        feedback.textContent = "🔥 ARDIENTE";
        panel.classList.add("hot-zone");
    }
    else if (diff <= 15) {
        feedback.textContent = "🟠 TIBIO";
        panel.classList.add("mid-zone");
    }
    else {
        feedback.textContent = "❄️ HELADO";
        panel.classList.add("cold-zone");
    }

    input.value = "";
    input.focus();
}

function endSession(win) {
    finished = true;
    input.disabled = true;
    button.disabled = true;

    if (!win) {
        feedback.textContent = `☠️ Tiempo agotado. Número: ${hiddenValue}`;
        panel.classList.add("hot-zone");
    }
}

button.addEventListener("click", analyze);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") analyze();
});
