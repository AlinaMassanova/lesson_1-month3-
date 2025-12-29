// ---------- ЗАДАНИЕ 1: Изменение фона ----------
const changeBgBtn = document.getElementById("change-bg");
const title = document.getElementById("page-title");

changeBgBtn.addEventListener("click", function () {
    const color = prompt("Введите цвет фона (например: red, blue, green)");

    if (
        color === "red" ||
        color === "blue" ||
        color === "green" ||
        color === "yellow" ||
        color === "black" ||
        color === "white"
    ) {
        document.body.style.backgroundColor = color;
        title.innerText = "Фон изменён на " + color;
    } else {
        title.innerText = "Ошибка! Введите корректный цвет";
    }
});

// ---------- ЗАДАНИЕ 2: Светофор ----------
const trafficBtn = document.getElementById("control-traffic");
const redLamp = document.getElementById("red");
const yellowLamp = document.getElementById("yellow");
const greenLamp = document.getElementById("green");
const statusText = document.getElementById("status");

function resetLights() {
    redLamp.classList.remove("on");
    yellowLamp.classList.remove("on");
    greenLamp.classList.remove("on");
}

trafficBtn.addEventListener("click", function () {
    const input = prompt("Введите цвет светофора (red, yellow, green)");

    resetLights();

    if (input === "red") {
        redLamp.classList.add("on");
        statusText.innerText = "STOP";
    } else if (input === "yellow") {
        yellowLamp.classList.add("on");
        statusText.innerText = "WAIT";
    } else if (input === "green") {
        greenLamp.classList.add("on");
        statusText.innerText = "GO";
    } else {
        statusText.innerText = "Ошибка! Введите корректный цвет";
    }
});
