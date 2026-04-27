const categoryData = [
  { icon: "💰", title: "Финансы и Деньги", desc: "Кредиты, инвестиции, налоги, крипто, бизнес" },
  { icon: "🏥", title: "Здоровье и Тело", desc: "BMI, калории, спорт, семья, гидратация" },
  { icon: "🛠", title: "Строительство и Математика", desc: "Геометрия, материалы, электрика, алгебра" },
  { icon: "🌍", title: "Единицы измерения", desc: "Длина, вес, температура, давление, размеры" },
  { icon: "💻", title: "IT и Разработка", desc: "Hex/Bin/Dec, JSON, сети, цвета, ratio" },
  { icon: "🚗", title: "Транспорт и Время", desc: "Расход топлива, таймзоны, даты, кухня" },
  { icon: "🎲", title: "Разное и Фан", desc: "Вероятность, случайность, экология" },
];

const quickAccessData = [
  { title: "Курс BTC", value: "$66,420", hint: "обновлено 12 сек назад" },
  { title: "Калории / день", value: "2,410 kcal", hint: "BMR + активность" },
  { title: "Ипотека / месяц", value: "66,900 ₽", hint: "20 лет, 12.5%" },
  { title: "USD → EUR", value: "0.92", hint: "по текущему курсу" },
];

const CALCULATORS = [
  { id: "mortgage", name: "Ипотека", category: "Финансы и Деньги", visual: "chart", fields: [{ key: "amount", label: "Сумма кредита", value: 6000000 }, { key: "years", label: "Срок (лет)", value: 20 }, { key: "rate", label: "Ставка (% годовых)", value: 12.5 }], compute: (v) => { const r = v.rate / 100 / 12; const n = v.years * 12; const m = (v.amount * r) / (1 - Math.pow(1 + r, -n)); const total = m * n; const overpay = total - v.amount; return { lines: [`Платёж: ${fmt(m)} ₽/мес`, `Переплата: ${fmt(overpay)} ₽`], chart: { principal: v.amount, overpay } }; } },
  { id: "carLoan", name: "Автокредит", category: "Финансы и Деньги", fields: [{ key: "price", label: "Цена авто", value: 2500000 }, { key: "down", label: "Первоначальный взнос", value: 500000 }, { key: "rate", label: "Ставка (% годовых)", value: 14.2 }, { key: "years", label: "Срок (лет)", value: 5 }], compute: (v) => { const amount = Math.max(0, v.price - v.down); const r = v.rate / 100 / 12; const n = v.years * 12; const m = (amount * r) / (1 - Math.pow(1 + r, -n)); return { lines: [`Кредит: ${fmt(amount)} ₽`, `Платёж: ${fmt(m)} ₽/мес`] }; } },
  { id: "compound", name: "Сложные проценты", category: "Финансы и Деньги", fields: [{ key: "start", label: "Начальная сумма", value: 100000 }, { key: "add", label: "Пополнение в месяц", value: 10000 }, { key: "rate", label: "Годовая доходность (%)", value: 12 }, { key: "years", label: "Срок (лет)", value: 10 }], compute: (v) => { const n = v.years * 12; const i = v.rate / 100 / 12; const fv = v.start * Math.pow(1 + i, n) + v.add * ((Math.pow(1 + i, n) - 1) / i); return { lines: [`Итоговая сумма: ${fmt(fv)} ₽`, `Вложено: ${fmt(v.start + v.add * n)} ₽`] }; } },
  { id: "vat", name: "НДС (VAT)", category: "Финансы и Деньги", fields: [{ key: "amount", label: "Сумма без НДС", value: 10000 }, { key: "rate", label: "Ставка НДС (%)", value: 20 }], compute: (v) => { const vat = v.amount * (v.rate / 100); return { lines: [`НДС: ${fmt(vat)} ₽`, `Сумма с НДС: ${fmt(v.amount + vat)} ₽`] }; } },
  { id: "grossNet", name: "Зарплата Gross → Net", category: "Финансы и Деньги", fields: [{ key: "gross", label: "Gross зарплата", value: 180000 }, { key: "tax", label: "Налог (%)", value: 13 }], compute: (v) => ({ lines: [`Net: ${fmt(v.gross * (1 - v.tax / 100))} ₽`, `Налог: ${fmt(v.gross * (v.tax / 100))} ₽`] }) },
  { id: "cryptoPnl", name: "Крипто PnL", category: "Финансы и Деньги", fields: [{ key: "buy", label: "Цена покупки", value: 55000 }, { key: "sell", label: "Цена продажи", value: 66420 }, { key: "coins", label: "Количество монет", value: 0.45 }], compute: (v) => { const pnl = (v.sell - v.buy) * v.coins; return { lines: [`Прибыль/убыток: ${fmt(pnl)} $`, `ROI: ${((v.sell / v.buy - 1) * 100).toFixed(2)}%`] }; } },

  { id: "bmi", name: "ИМТ (BMI)", category: "Здоровье и Тело", visual: "bmi", fields: [{ key: "height", label: "Рост (см)", value: 178 }, { key: "weight", label: "Вес (кг)", value: 82 }], compute: (v) => { const bmi = v.weight / Math.pow(v.height / 100, 2); let state = "Норма"; if (bmi < 18.5) state = "Недостаток массы"; else if (bmi >= 25 && bmi < 30) state = "Избыточный вес"; else if (bmi >= 30) state = "Ожирение"; return { lines: [`ИМТ: ${bmi.toFixed(1)}`, `Категория: ${state}`], bmi }; } },
  { id: "bmr", name: "Норма калорий (BMR)", category: "Здоровье и Тело", fields: [{ key: "weight", label: "Вес (кг)", value: 82 }, { key: "height", label: "Рост (см)", value: 178 }, { key: "age", label: "Возраст", value: 29 }, { key: "activity", label: "Активность (1.2-1.9)", value: 1.55 }], compute: (v) => { const bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age + 5; return { lines: [`BMR: ${fmt(bmr)} kcal`, `Поддержание: ${fmt(bmr * v.activity)} kcal/день`] }; } },
  { id: "bodyFat", name: "Процент жира (оценка)", category: "Здоровье и Тело", fields: [{ key: "bmi", label: "BMI", value: 24.5 }, { key: "age", label: "Возраст", value: 30 }], compute: (v) => { const bf = 1.2 * v.bmi + 0.23 * v.age - 16.2; return { lines: [`Жир в теле: ${bf.toFixed(1)}%`] }; } },
  { id: "water", name: "Трекер воды", category: "Здоровье и Тело", fields: [{ key: "weight", label: "Вес (кг)", value: 82 }, { key: "sport", label: "Спорт (мин/день)", value: 30 }], compute: (v) => ({ lines: [`Воды в день: ${(v.weight * 0.035 + v.sport * 0.012).toFixed(2)} л`] }) },
  { id: "oneRM", name: "Максимальный жим (1RM)", category: "Здоровье и Тело", fields: [{ key: "weight", label: "Вес штанги (кг)", value: 80 }, { key: "reps", label: "Повторения", value: 8 }], compute: (v) => ({ lines: [`1RM (Эпли): ${(v.weight * (1 + v.reps / 30)).toFixed(1)} кг`] }) },

  { id: "cube", name: "Геометрия: Куб", category: "Строительство и Математика", visual: "cube", fields: [{ key: "edge", label: "Ребро куба (см)", value: 12 }], compute: (v) => ({ lines: [`Площадь: ${fmt(6 * v.edge * v.edge)} см²`, `Объём: ${fmt(Math.pow(v.edge, 3))} см³`], edge: v.edge }) },
  { id: "circle", name: "Геометрия: Круг", category: "Строительство и Математика", fields: [{ key: "r", label: "Радиус (см)", value: 15 }], compute: (v) => ({ lines: [`Площадь: ${(Math.PI * v.r * v.r).toFixed(2)} см²`, `Длина окружности: ${(2 * Math.PI * v.r).toFixed(2)} см`] }) },
  { id: "concrete", name: "Бетон", category: "Строительство и Математика", fields: [{ key: "length", label: "Длина (м)", value: 10 }, { key: "width", label: "Ширина (м)", value: 8 }, { key: "height", label: "Толщина (м)", value: 0.2 }], compute: (v) => ({ lines: [`Объём бетона: ${(v.length * v.width * v.height).toFixed(2)} м³`] }) },
  { id: "paint", name: "Краска", category: "Строительство и Математика", fields: [{ key: "area", label: "Площадь стен (м²)", value: 80 }, { key: "layers", label: "Слоёв", value: 2 }, { key: "coverage", label: "Покрытие (м²/л)", value: 10 }], compute: (v) => ({ lines: [`Нужно краски: ${((v.area * v.layers) / v.coverage).toFixed(2)} л`] }) },
  { id: "ohm", name: "Закон Ома", category: "Строительство и Математика", fields: [{ key: "voltage", label: "Напряжение (V)", value: 220 }, { key: "resistance", label: "Сопротивление (Ω)", value: 44 }], compute: (v) => ({ lines: [`Сила тока: ${(v.voltage / v.resistance).toFixed(2)} A`] }) },
  { id: "quadratic", name: "Квадратное уравнение", category: "Строительство и Математика", fields: [{ key: "a", label: "a", value: 1 }, { key: "b", label: "b", value: -5 }, { key: "c", label: "c", value: 6 }], compute: (v) => { const d = v.b * v.b - 4 * v.a * v.c; if (d < 0) return { lines: [`D = ${d}`, "Корней нет (в вещественных числах)"] }; const x1 = (-v.b + Math.sqrt(d)) / (2 * v.a); const x2 = (-v.b - Math.sqrt(d)) / (2 * v.a); return { lines: [`D = ${d}`, `x1 = ${x1.toFixed(3)}, x2 = ${x2.toFixed(3)}`] }; } },

  { id: "mToFt", name: "Метры → футы", category: "Единицы измерения", fields: [{ key: "m", label: "Метры", value: 10 }], compute: (v) => ({ lines: [`Футы: ${(v.m * 3.28084).toFixed(3)} ft`] }) },
  { id: "kgToLb", name: "Кг → фунты", category: "Единицы измерения", fields: [{ key: "kg", label: "Килограммы", value: 72 }], compute: (v) => ({ lines: [`Фунты: ${(v.kg * 2.20462).toFixed(3)} lb`] }) },
  { id: "cToF", name: "°C → °F", category: "Единицы измерения", fields: [{ key: "c", label: "Цельсий", value: 23 }], compute: (v) => ({ lines: [`Фаренгейт: ${(v.c * 9 / 5 + 32).toFixed(2)} °F`] }) },
  { id: "psiToBar", name: "PSI → Bar", category: "Единицы измерения", fields: [{ key: "psi", label: "PSI", value: 100 }], compute: (v) => ({ lines: [`Bar: ${(v.psi * 0.0689476).toFixed(3)}`] }) },
  { id: "bitsToTb", name: "Биты → ТБ", category: "Единицы измерения", fields: [{ key: "bits", label: "Биты", value: 1000000000000 }], compute: (v) => ({ lines: [`Терабайты: ${(v.bits / 8 / 1024 / 1024 / 1024 / 1024).toFixed(4)} TB`] }) },
  { id: "downloadTime", name: "Время скачивания", category: "Единицы измерения", fields: [{ key: "fileGb", label: "Размер файла (GB)", value: 20 }, { key: "speedMbps", label: "Скорость (Mbps)", value: 200 }], compute: (v) => { const sec = (v.fileGb * 8 * 1024) / v.speedMbps; return { lines: [`Время: ${formatDuration(sec)}`] }; } },

  { id: "baseConvert", name: "Hex/Bin/Dec", category: "IT и Разработка", fields: [{ key: "dec", label: "Decimal", value: 255 }], compute: (v) => ({ lines: [`HEX: ${Math.round(v.dec).toString(16).toUpperCase()}`, `BIN: ${Math.round(v.dec).toString(2)}`] }) },
  { id: "subnet", name: "Подсети IPv4", category: "IT и Разработка", fields: [{ key: "prefix", label: "Префикс сети (/)", value: 24 }], compute: (v) => ({ lines: [`Хостов: ${Math.max(0, Math.pow(2, 32 - v.prefix) - 2)}`, `Маска: ${prefixToMask(v.prefix)}`] }) },
  { id: "ping", name: "Задержка (Ping)", category: "IT и Разработка", fields: [{ key: "distance", label: "Дистанция (км)", value: 1500 }, { key: "factor", label: "Коэф. маршрута", value: 1.7 }], compute: (v) => ({ lines: [`Минимальный RTT: ${((v.distance * 2) / 200000 * 1000 * v.factor).toFixed(2)} ms`] }) },
  { id: "color", name: "RGB → HEX", category: "IT и Разработка", fields: [{ key: "r", label: "R", value: 22 }, { key: "g", label: "G", value: 119 }, { key: "b", label: "B", value: 255 }], compute: (v) => ({ lines: [`HEX: #${toHex(v.r)}${toHex(v.g)}${toHex(v.b)}`] }) },
  { id: "ratio", name: "Aspect Ratio", category: "IT и Разработка", fields: [{ key: "width", label: "Ширина", value: 1920 }, { key: "height", label: "Высота", value: 1080 }, { key: "newWidth", label: "Новая ширина", value: 1280 }], compute: (v) => ({ lines: [`Нов. высота: ${Math.round((v.newWidth * v.height) / v.width)} px`] }) },

  { id: "fuel", name: "Расход топлива", category: "Транспорт и Время", fields: [{ key: "distance", label: "Пробег (км)", value: 420 }, { key: "liters", label: "Израсходовано (л)", value: 35 }], compute: (v) => ({ lines: [`Расход: ${((v.liters / v.distance) * 100).toFixed(2)} л/100км`] }) },
  { id: "tripCost", name: "Стоимость поездки", category: "Транспорт и Время", fields: [{ key: "distance", label: "Расстояние (км)", value: 640 }, { key: "consumption", label: "Расход (л/100км)", value: 7.8 }, { key: "price", label: "Цена топлива", value: 63 }], compute: (v) => ({ lines: [`Стоимость: ${fmt((v.distance / 100) * v.consumption * v.price)} ₽`] }) },
  { id: "daysBetween", name: "Дней между датами", category: "Транспорт и Время", fields: [{ key: "d1", label: "Дата 1 (timestamp)", value: 1714176000000 }, { key: "d2", label: "Дата 2 (timestamp)", value: 1716768000000 }], compute: (v) => ({ lines: [`Разница: ${Math.abs(v.d2 - v.d1) / 86400000} дней`] }) },
  { id: "timezone", name: "Разница часовых поясов", category: "Транспорт и Время", fields: [{ key: "utc1", label: "UTC города 1", value: 3 }, { key: "utc2", label: "UTC города 2", value: -4 }], compute: (v) => ({ lines: [`Разница: ${Math.abs(v.utc1 - v.utc2)} ч`] }) },
  { id: "kitchen", name: "Ложки в граммы", category: "Транспорт и Время", fields: [{ key: "spoons", label: "Столовые ложки", value: 5 }, { key: "gramsPerSpoon", label: "Грамм в 1 ложке", value: 15 }], compute: (v) => ({ lines: [`Вес: ${fmt(v.spoons * v.gramsPerSpoon)} г`] }) },

  { id: "lottery", name: "Шанс в лотерее", category: "Разное и Фан", fields: [{ key: "n", label: "Всего чисел", value: 45 }, { key: "k", label: "Нужно угадать", value: 6 }], compute: (v) => ({ lines: [`Шанс: 1 к ${Math.round(comb(v.n, v.k)).toLocaleString("ru-RU")}`] }) },
  { id: "coin", name: "Подбрасывание монетки", category: "Разное и Фан", fields: [{ key: "p", label: "Орёл (%)", value: 50 }, { key: "tries", label: "Количество бросков", value: 10 }], compute: (v) => ({ lines: [`Ожидаемо орлов: ${(v.tries * v.p / 100).toFixed(2)}`] }) },
  { id: "random", name: "Случайное число", category: "Разное и Фан", fields: [{ key: "min", label: "Min", value: 1 }, { key: "max", label: "Max", value: 100 }], compute: (v) => ({ lines: [`Результат: ${Math.floor(v.min + Math.random() * (v.max - v.min + 1))}`] }) },
  { id: "typing", name: "Скорость печати", category: "Разное и Фан", fields: [{ key: "chars", label: "Символов", value: 1250 }, { key: "minutes", label: "Минут", value: 5 }], compute: (v) => ({ lines: [`Скорость: ${(v.chars / 5 / v.minutes).toFixed(1)} WPM`] }) },
  { id: "carbon", name: "Углеродный след", category: "Разное и Фан", fields: [{ key: "kwh", label: "Электричество (кВт·ч/мес)", value: 260 }, { key: "carKm", label: "Авто (км/мес)", value: 900 }, { key: "flights", label: "Перелеты/год", value: 2 }], compute: (v) => ({ lines: [`Оценка: ${(v.kwh * 0.0004 * 12 + v.carKm * 0.0002 * 12 + v.flights * 0.25).toFixed(2)} тCO2/год`] }) },
];

const grid = document.getElementById("categoryGrid");
const quickAccess = document.getElementById("quickAccess");
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const search = document.getElementById("globalSearch");
const calculatorSelect = document.getElementById("calculatorSelect");
const form = document.getElementById("dynamicForm");
const resultBlock = document.getElementById("resultBlock");
const chart = document.getElementById("mortgageChart");
const bmiScale = document.getElementById("bmiScale");
const bmiPointer = bmiScale.querySelector(".bmi-pointer");
const cubeView = document.getElementById("cubeView");

let currentCalc = CALCULATORS[0];

function fmt(value) {
  return Math.round(value).toLocaleString("ru-RU");
}
function toHex(v) {
  return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0").toUpperCase();
}
function comb(n, k) {
  if (k > n) return 0;
  let result = 1;
  for (let i = 1; i <= k; i += 1) result *= (n - i + 1) / i;
  return result;
}
function prefixToMask(prefix) {
  let bits = "1".repeat(prefix).padEnd(32, "0");
  return [bits.slice(0, 8), bits.slice(8, 16), bits.slice(16, 24), bits.slice(24, 32)].map((x) => parseInt(x, 2)).join(".");
}
function formatDuration(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.round(sec % 60);
  return `${h}ч ${m}м ${s}с`;
}

function setTheme(nextTheme) {
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("allcounter-theme", nextTheme);
}

function renderCards() {
  grid.innerHTML = "";
  categoryData.forEach((category) => {
    const article = document.createElement("article");
    article.className = "tile";
    article.dataset.title = category.title.toLowerCase();
    article.dataset.category = category.title;
    article.innerHTML = `<span>${category.icon}</span><h3>${category.title}</h3><p>${category.desc}</p>`;
    article.addEventListener("click", () => {
      const first = CALCULATORS.find((c) => c.category === category.title);
      if (first) {
        calculatorSelect.value = first.id;
        selectCalculator(first.id);
      }
    });
    grid.appendChild(article);
  });

  quickAccess.innerHTML = "";
  quickAccessData.forEach((item) => {
    const article = document.createElement("article");
    article.className = "quick-card";
    article.innerHTML = `<strong>${item.title}</strong><div class="quick-value">${item.value}</div><small>${item.hint}</small>`;
    quickAccess.appendChild(article);
  });
}

function renderSelect() {
  calculatorSelect.innerHTML = "";
  categoryData.forEach((cat) => {
    const group = document.createElement("optgroup");
    group.label = cat.title;
    CALCULATORS.filter((c) => c.category === cat.title).forEach((calc) => {
      const opt = document.createElement("option");
      opt.value = calc.id;
      opt.textContent = calc.name;
      group.appendChild(opt);
    });
    calculatorSelect.appendChild(group);
  });
}

function renderForm(calc) {
  form.innerHTML = "";
  calc.fields.forEach((field) => {
    const label = document.createElement("label");
    label.innerHTML = `${field.label}<input type="number" name="${field.key}" value="${field.value}" />`;
    form.appendChild(label);
  });
}

function drawMortgageChart(principal, overpay) {
  const ctx = chart.getContext("2d");
  const width = chart.width;
  const height = chart.height;
  const baseY = height - 30;
  const max = Math.max(principal, overpay);
  const principalHeight = (principal / max) * (height - 60);
  const overpayHeight = (overpay / max) * (height - 60);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(100, 116, 139, 0.22)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#1677ff";
  ctx.fillRect(90, baseY - principalHeight, 110, principalHeight);
  ctx.fillStyle = "#39ff88";
  ctx.fillRect(270, baseY - overpayHeight, 110, overpayHeight);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "13px Inter";
  ctx.fillText("Тело кредита", 86, baseY + 18);
  ctx.fillText("Переплата", 290, baseY + 18);
}

function setVisual(calc, output) {
  chart.classList.toggle("hidden", calc.visual !== "chart");
  bmiScale.classList.toggle("hidden", calc.visual !== "bmi");
  cubeView.classList.toggle("hidden", calc.visual !== "cube");

  if (calc.visual === "chart" && output.chart) drawMortgageChart(output.chart.principal, output.chart.overpay);
  if (calc.visual === "bmi" && typeof output.bmi === "number") {
    const clamped = Math.max(12, Math.min(40, output.bmi));
    bmiPointer.style.left = `${((clamped - 12) / 28) * 100}%`;
  }
  if (calc.visual === "cube" && typeof output.edge === "number") {
    document.querySelector(".cube").style.setProperty("--size", `${Math.max(42, Math.min(130, output.edge * 7))}px`);
  }
}

function updateResult() {
  const values = {};
  currentCalc.fields.forEach((field) => {
    values[field.key] = Number(form.elements[field.key].value);
  });

  const output = currentCalc.compute(values);
  resultBlock.innerHTML = `<strong>${currentCalc.name}</strong><ul class="result-list">${output.lines.map((line) => `<li>${line}</li>`).join("")}</ul>`;
  setVisual(currentCalc, output);
}

function selectCalculator(calcId) {
  const calc = CALCULATORS.find((c) => c.id === calcId);
  if (!calc) return;
  currentCalc = calc;
  renderForm(calc);
  updateResult();
}

function bindEvents() {
  themeToggle.addEventListener("click", () => {
    const now = root.getAttribute("data-theme");
    setTheme(now === "light" ? "dark" : "light");
  });

  calculatorSelect.addEventListener("change", (e) => selectCalculator(e.target.value));
  form.addEventListener("input", updateResult);

  search.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll(".tile").forEach((tile) => {
      const visible = tile.dataset.title.includes(query) || query.length === 0;
      tile.classList.toggle("hidden", !visible);
    });
  });
}

function init() {
  renderCards();
  renderSelect();
  const savedTheme = localStorage.getItem("allcounter-theme");
  if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  bindEvents();
  selectCalculator(CALCULATORS[0].id);
}

init();
