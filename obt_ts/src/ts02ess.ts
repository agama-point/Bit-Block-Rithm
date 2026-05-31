// ts02double.ts – ECC251: skalární násobení bodu G

// Typy z ess251.js (global)
declare function scalar_mult(k: number, P: [number, number]): [number, number] | null;
declare const ECC_PARAMS: {
  p: number;
  a: number;
  b: number;
  G: [number, number];
  n: number;
};

function initCalculator(): void {
  const inp = document.getElementById("inp") as HTMLInputElement | null;
  const outX = document.getElementById("out-x") as HTMLElement | null;
  const outY = document.getElementById("out-y") as HTMLElement | null;

  if (!inp || !outX || !outY) return;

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
    } else {
      setResult(outX, outY, String(point[0]), String(point[1]), "result-value");
    }
  });
}

function setResult(
  outX: HTMLElement,
  outY: HTMLElement,
  x: string,
  y: string,
  cls: string
): void {
  outX.textContent = x;
  outY.textContent = y;
  outX.className = cls;
  outY.className = cls;
}

function initTheme(): void {
  const toggle = document.getElementById("toggle") as HTMLButtonElement | null;
  if (!toggle) return;

  const saved = localStorage.getItem("theme") ?? "light";
  applyTheme(saved, toggle);

  toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") ?? "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, toggle);
    localStorage.setItem("theme", next);
  });
}

function applyTheme(theme: string, toggle: HTMLButtonElement): void {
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
