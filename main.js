const numbers = document.querySelectorAll('.numbers');
const result = document.querySelector('.result span');
const signs = document.querySelectorAll('.sign');
const equals = document.querySelector('.equals');
const clear = document.querySelector('.clear');
const negative = document.querySelector('.negative');
const percent = document.querySelector('.percent');
const decimal = document.querySelector('.decimal');

let first = "";
let second = "";
let sign = "";
let resultValue = 0;

function render() {
    if (sign === "") {
        result.innerHTML = first === "" ? "0" : first;
    } else {
        result.innerHTML = first + sign + second;
    }
}

function appendNumber(digit) {
    if (sign === "") {
        first += digit;
    } else {
        second += digit;
    }
    render();
}

function setSign(value) {
    if (first === "") return;
    if (second !== "") {
        calculate();
    }
    sign = value;
    render();
}

function calculate() {
    if (first === "" || sign === "" || second === "") return;

    const a = parseFloat(first);
    const b = parseFloat(second);

    if (sign === "+") resultValue = a + b;
    else if (sign === "-") resultValue = a - b;
    else if (sign === "x") resultValue = a * b;
    else if (sign === "/") resultValue = a / b;

    resultValue = checkResultLength(resultValue);

    first = String(resultValue);
    second = "";
    sign = "";

    result.innerHTML = first;
}

function checkResultLength(value) {
    let str = JSON.stringify(value);
    if (str.length >= 8) {
        return parseFloat(value.toFixed(5));
    }
    return value;
}

function toggleNegative() {
    if (sign === "" && first !== "") {
        first = String(-parseFloat(first));
    } else if (second !== "") {
        second = String(-parseFloat(second));
    }
    render();
}

function applyPercent() {
    if (sign === "" && first !== "") {
        first = String(parseFloat(first) / 100);
    } else if (second !== "") {
        second = String(parseFloat(second) / 100);
    }
    render();
}

function addDecimal() {
    if (sign === "") {
        if (!first.includes(".")) first = (first === "" ? "0" : first) + ".";
    } else {
        if (!second.includes(".")) second = (second === "" ? "0" : second) + ".";
    }
    render();
}

function resetAll() {
    first = "";
    second = "";
    sign = "";
    resultValue = 0;
    result.innerHTML = "0";
}

// --- events ---
numbers.forEach(btn => {
    btn.addEventListener('click', (e) => {
        appendNumber(e.target.getAttribute('value'));
    });
});

signs.forEach(btn => {
    btn.addEventListener('click', (e) => {
        setSign(e.target.getAttribute('value'));
    });
});

equals.addEventListener('click', calculate);
clear.addEventListener('click', resetAll);
negative.addEventListener('click', toggleNegative);
percent.addEventListener('click', applyPercent);
decimal.addEventListener('click', addDecimal);

// --- keyboard support ---
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    else if (e.key === '+') setSign('+');
    else if (e.key === '-') setSign('-');
    else if (e.key === '*') setSign('x');
    else if (e.key === '/') { e.preventDefault(); setSign('/'); }
    else if (e.key === '.') addDecimal();
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Escape') resetAll();
    else if (e.key === '%') applyPercent();
});