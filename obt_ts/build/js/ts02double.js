"use strict";
// ts02double.ts – ECC251: skalární násobení bodu G
function initCalculator() {
    const inp = document.getElementById("inp");
    const outX = document.getElementById("out-x");
    const outY = document.getElementById("out-y");
    if (!inp || !outX || !outY)
        return;
    inp.addEventListener("input", () => {
        const raw = inp.value.trim();
        if (raw === "") {
            setResult(outX, outY, "—", "—", "placeholder");
            return;
        }
        const k = parseInt(raw, 10);
        if (isNaN(k) || !Number.isInteger(k)) {
            setResult(outX, outY, "neplatné číslo", "", "error");
            return;
        }
        if (k === 0) {
            setResult(outX, outY, "∞", "∞", "result-value");
            return;
        }
        const point = scalar_mult(k, ECC_PARAMS.G);
        if (point === null) {
            setResult(outX, outY, "∞", "(bod v nekonečnu)", "result-value");
        }
        else {
            setResult(outX, outY, String(point[0]), String(point[1]), "result-value");
        }
    });
}
function setResult(outX, outY, x, y, cls) {
    outX.textContent = x;
    outY.textContent = y;
    outX.className = cls;
    outY.className = cls;
}
function initTheme() {
    var _a;
    const toggle = document.getElementById("toggle");
    if (!toggle)
        return;
    const saved = (_a = localStorage.getItem("theme")) !== null && _a !== void 0 ? _a : "light";
    applyTheme(saved, toggle);
    toggle.addEventListener("click", () => {
        var _a;
        const current = (_a = document.documentElement.getAttribute("data-theme")) !== null && _a !== void 0 ? _a : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next, toggle);
        localStorage.setItem("theme", next);
    });
}
function applyTheme(theme, toggle) {
    document.documentElement.setAttribute("data-theme", theme);
    toggle.textContent = theme === "dark" ? "tmavý" : "světlý";
}
document.addEventListener("DOMContentLoaded", () => {
    initCalculator();
    initTheme();
    // Zobraz parametry křivky
    const info = document.getElementById("curve-info");
    if (info) {
        const { p, a, b, G, n } = ECC_PARAMS;
        info.textContent = `y² = x³ + ${a}x + ${b}  (mod ${p}),  G = [${G}],  n = ${n}`;
    }
});
//# sourceMappingURL=ts02double.js.map