
/**
 * =========================================================================
 * 1. DEFAULT FALLBACK DATA (Exact Pune API Response Schema)
 * =========================================================================
 */
const FALLBACK_DATA = {
    dayTemp: [
        { avgTemp: 22.5, date: "2026-12-15", maxTemp: 30.7, minTemp: 15.7 },
        { avgTemp: 23.6, date: "2026-12-16", maxTemp: 32.1, minTemp: 17.1 },
        { avgTemp: 23.0, date: "2026-12-17", maxTemp: 32.1, minTemp: 16.6 },
        { avgTemp: 22.7, date: "2026-12-18", maxTemp: 31.2, minTemp: 15.6 },
        { avgTemp: 23.0, date: "2026-12-19", maxTemp: 30.5, minTemp: 16.7 },
        { avgTemp: 23.6, date: "2026-12-20", maxTemp: 29.3, minTemp: 17.4 },
        { avgTemp: 23.9, date: "2026-12-21", maxTemp: 29.2, minTemp: 18.1 }
    ],
    weatherResponse: {
        city: "Pune",
        country: "India",
        region: "Maharashtra",
        condition: "Smoky haze",
        temperature: 17.6
    }
};

/**
 * =========================================================================
 * 2. STANDALONE ANIMATED WEATHER SVG LIBRARY
 * Each SVG includes embedded <style> so it stays animated when downloaded.
 * =========================================================================
 */
const WEATHER_SVGS = {
    smoky_haze: {
        label: "Smoky Haze / Mist / Fog",
        filename: "smoky-haze.svg",
        sampleCondition: "Smoky haze",
        theme: { from: "#1e293b", via: "#334155", to: "#4a3b32", orb1: "rgba(245,158,11,0.22)", orb2: "rgba(148,163,184,0.18)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="hazeSun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hazeWave" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.15"/>
      <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.15"/>
    </linearGradient>
    <style>
      .sun-pulse { animation: pulse 4s ease-in-out infinite; transform-origin: 60px 44px; }
      .w1 { animation: drift1 5.5s ease-in-out infinite; }
      .w2 { animation: drift2 6.5s ease-in-out infinite; }
      .w3 { animation: drift1 7.2s ease-in-out infinite; }
      @keyframes pulse { 0%,100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.07); opacity: 1; } }
      @keyframes drift1 { 0%,100% { transform: translateX(-5px); } 50% { transform: translateX(6px); } }
      @keyframes drift2 { 0%,100% { transform: translateX(6px); } 50% { transform: translateX(-5px); } }
    </style>
  </defs>
  <circle class="sun-pulse" cx="60" cy="44" r="30" fill="url(#hazeSun)"/>
  <circle cx="60" cy="44" r="16" fill="#fcd34d" opacity="0.9"/>
  <path class="w1" d="M18 62 Q39 55 60 62 T102 62" fill="none" stroke="url(#hazeWave)" stroke-width="6" stroke-linecap="round"/>
  <path class="w2" d="M14 76 Q38 69 62 76 T106 76" fill="none" stroke="url(#hazeWave)" stroke-width="6.5" stroke-linecap="round" opacity="0.85"/>
  <path class="w3" d="M22 90 Q42 84 62 90 T98 90" fill="none" stroke="url(#hazeWave)" stroke-width="5.5" stroke-linecap="round" opacity="0.65"/>
</svg>`
    },
    sunny: {
        label: "Sunny / Clear",
        filename: "sunny-clear.svg",
        sampleCondition: "Sunny",
        theme: { from: "#0c4a6e", via: "#0369a1", to: "#1e3a8a", orb1: "rgba(251,191,36,0.28)", orb2: "rgba(56,189,248,0.25)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="sunCore" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="65%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </radialGradient>
    <style>
      .rays { animation: spin 18s linear infinite; transform-origin: 60px 60px; }
      .glow { animation: breathe 3.5s ease-in-out infinite; transform-origin: 60px 60px; }
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes breathe { 0%,100% { transform: scale(1); opacity: 0.35; } 50% { transform: scale(1.12); opacity: 0.55; } }
    </style>
  </defs>
  <circle class="glow" cx="60" cy="60" r="36" fill="#fbbf24"/>
  <g class="rays" stroke="#fde047" stroke-width="4.5" stroke-linecap="round">
    <line x1="60" y1="14" x2="60" y2="24"/>
    <line x1="60" y1="96" x2="60" y2="106"/>
    <line x1="14" y1="60" x2="24" y2="60"/>
    <line x1="96" y1="60" x2="106" y2="60"/>
    <line x1="27.5" y1="27.5" x2="34.5" y2="34.5"/>
    <line x1="85.5" y1="85.5" x2="92.5" y2="92.5"/>
    <line x1="92.5" y1="27.5" x2="85.5" y2="34.5"/>
    <line x1="34.5" y1="85.5" x2="27.5" y2="92.5"/>
  </g>
  <circle cx="60" cy="60" r="22" fill="url(#sunCore)"/>
</svg>`
    },
    partly_cloudy: {
        label: "Partly Cloudy",
        filename: "partly-cloudy.svg",
        sampleCondition: "Partly cloudy",
        theme: { from: "#1e3a5f", via: "#2c5282", to: "#1e293b", orb1: "rgba(251,191,36,0.2)", orb2: "rgba(125,211,252,0.2)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="pcSun" cx="45%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
    <linearGradient id="pcCloud" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
    <style>
      .cloud-float { animation: floatC 5s ease-in-out infinite; }
      .sun-bob { animation: bobS 6s ease-in-out infinite; }
      @keyframes floatC { 0%,100% { transform: translateX(-3px); } 50% { transform: translateX(4px); } }
      @keyframes bobS { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-3px); } }
    </style>
  </defs>
  <circle class="sun-bob" cx="74" cy="44" r="19" fill="url(#pcSun)"/>
  <path class="cloud-float" d="M32 84h52a16 16 0 0 0 2-31.8A22 22 0 0 0 43 46a18 18 0 0 0-11 38Z" fill="url(#pcCloud)"/>
</svg>`
    },
    cloudy: {
        label: "Cloudy / Overcast",
        filename: "cloudy.svg",
        sampleCondition: "Overcast clouds",
        theme: { from: "#1e293b", via: "#334155", to: "#1e293b", orb1: "rgba(148,163,184,0.22)", orb2: "rgba(100,116,139,0.2)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="cBack" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <linearGradient id="cFront" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
    <style>
      .cb { animation: driftB 7s ease-in-out infinite; }
      .cf { animation: driftF 5.5s ease-in-out infinite; }
      @keyframes driftB { 0%,100% { transform: translateX(4px); } 50% { transform: translateX(-4px); } }
      @keyframes driftF { 0%,100% { transform: translateX(-4px); } 50% { transform: translateX(4px); } }
    </style>
  </defs>
  <path class="cb" d="M46 66h42a13 13 0 0 0 1.5-25.8A18 18 0 0 0 54 35a14 14 0 0 0-8 31Z" fill="url(#cBack)" opacity="0.85"/>
  <path class="cf" d="M26 86h56a16 16 0 0 0 2-31.8A22 22 0 0 0 41 48a18 18 0 0 0-15 38Z" fill="url(#cFront)"/>
</svg>`
    },
    rain: {
        label: "Rain / Drizzle",
        filename: "rain.svg",
        sampleCondition: "Light rain",
        theme: { from: "#0f172a", via: "#1e3a5f", to: "#172554", orb1: "rgba(56,189,248,0.22)", orb2: "rgba(99,102,241,0.2)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="rCloud" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <style>
      .drop1 { animation: fall 1.2s linear infinite; }
      .drop2 { animation: fall 1.2s linear 0.4s infinite; }
      .drop3 { animation: fall 1.2s linear 0.8s infinite; }
      @keyframes fall {
        0% { transform: translate(0, 0); opacity: 0; }
        25% { opacity: 1; }
        100% { transform: translate(-6px, 22px); opacity: 0; }
      }
    </style>
  </defs>
  <path d="M28 70h56a15 15 0 0 0 2-29.8A21 21 0 0 0 43 34a17 17 0 0 0-15 36Z" fill="url(#rCloud)"/>
  <g stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round">
    <line class="drop1" x1="42" y1="76" x2="38" y2="87"/>
    <line class="drop2" x1="60" y1="76" x2="56" y2="87"/>
    <line class="drop3" x1="78" y1="76" x2="74" y2="87"/>
  </g>
</svg>`
    },
    thunderstorm: {
        label: "Thunderstorm",
        filename: "thunderstorm.svg",
        sampleCondition: "Thunderstorm",
        theme: { from: "#0f172a", via: "#1e1b4b", to: "#312e81", orb1: "rgba(250,204,21,0.2)", orb2: "rgba(129,140,248,0.22)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="tCloud" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <style>
      .bolt { animation: flash 2.4s ease-in-out infinite; }
      @keyframes flash { 0%,60%,100% { opacity: 0.25; } 65%,75% { opacity: 1; } 70% { opacity: 0.4; } }
    </style>
  </defs>
  <path d="M28 68h56a15 15 0 0 0 2-29.8A21 21 0 0 0 43 32a17 17 0 0 0-15 36Z" fill="url(#tCloud)"/>
  <polygon class="bolt" points="62,64 49,84 59,84 53,104 73,79 62,79" fill="#facc15"/>
</svg>`
    },
    snow: {
        label: "Snow / Frost",
        filename: "snow.svg",
        sampleCondition: "Light snow",
        theme: { from: "#0f172a", via: "#164e63", to: "#1e3a5f", orb1: "rgba(186,230,253,0.24)", orb2: "rgba(56,189,248,0.2)" },
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="sCloud" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <style>
      .f1 { animation: snowFall 2.4s linear infinite; }
      .f2 { animation: snowFall 2.4s linear 0.8s infinite; }
      .f3 { animation: snowFall 2.4s linear 1.6s infinite; }
      @keyframes snowFall {
        0% { transform: translate(0, 0); opacity: 0; }
        20% { opacity: 1; }
        100% { transform: translate(4px, 24px); opacity: 0; }
      }
    </style>
  </defs>
  <path d="M28 68h56a15 15 0 0 0 2-29.8A21 21 0 0 0 43 32a17 17 0 0 0-15 36Z" fill="url(#sCloud)"/>
  <g fill="#e0f2fe">
    <circle class="f1" cx="42" cy="78" r="3.5"/>
    <circle class="f2" cx="60" cy="76" r="4"/>
    <circle class="f3" cx="78" cy="78" r="3.5"/>
  </g>
</svg>`
    }
};

/**
 * =========================================================================
 * 3. APPLICATION STATE & HELPERS
 * =========================================================================
 */
let currentData = structuredClone(FALLBACK_DATA);
let currentUnit = "C"; // "C" or "F"
let isLiveApi = false;
let apiBaseUrl = "http://localhost:8081/weather/forecate";

/** Known city directory for realistic dynamic fallback data */
const CITY_DIRECTORY = {
    pune: { city: "Pune", region: "Maharashtra", country: "India", condition: "Smoky haze", temp: 17.6, minBase: 16.0, maxBase: 31.0 },
    mumbai: { city: "Mumbai", region: "Maharashtra", country: "India", condition: "Partly cloudy", temp: 27.4, minBase: 22.5, maxBase: 32.8 },
    delhi: { city: "Delhi", region: "Delhi", country: "India", condition: "Smoky haze", temp: 15.2, minBase: 9.5, maxBase: 23.4 },
    bengaluru: { city: "Bengaluru", region: "Karnataka", country: "India", condition: "Partly cloudy", temp: 21.8, minBase: 16.2, maxBase: 27.5 },
    bangalore: { city: "Bengaluru", region: "Karnataka", country: "India", condition: "Partly cloudy", temp: 21.8, minBase: 16.2, maxBase: 27.5 },
    latur: { city: "Latur", region: "Maharashtra", country: "India", condition: "Sunny", temp: 24.5, minBase: 15.8, maxBase: 31.6 },
    hyderabad: { city: "Hyderabad", region: "Telangana", country: "India", condition: "Sunny", temp: 23.9, minBase: 16.5, maxBase: 30.2 },
    chennai: { city: "Chennai", region: "Tamil Nadu", country: "India", condition: "Light rain", temp: 26.8, minBase: 23.0, maxBase: 30.5 },
    kolkata: { city: "Kolkata", region: "West Bengal", country: "India", condition: "Overcast clouds", temp: 21.2, minBase: 15.4, maxBase: 27.1 },
    london: { city: "London", region: "Greater London", country: "United Kingdom", condition: "Light rain", temp: 7.4, minBase: 4.2, maxBase: 10.1 },
    "new york": { city: "New York", region: "New York", country: "United States", condition: "Light snow", temp: 1.8, minBase: -2.1, maxBase: 4.9 },
    tokyo: { city: "Tokyo", region: "Kanto", country: "Japan", condition: "Sunny", temp: 9.6, minBase: 4.8, maxBase: 13.5 },
    paris: { city: "Paris", region: "Ile-de-France", country: "France", condition: "Overcast clouds", temp: 6.2, minBase: 3.0, maxBase: 9.4 },
    dubai: { city: "Dubai", region: "Dubai", country: "United Arab Emirates", condition: "Sunny", temp: 25.4, minBase: 19.2, maxBase: 28.6 }
};

/** Capitalize each word of a city name */
function titleCase(str) {
    return str
        .trim()
        .split(/\s+/)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ");
}

/** Deterministic hash from a string so any city gets consistent fallback weather */
function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
}

/**
 * Dynamic fallback generator:
 * - Uses exact Pune sample JSON when city is "pune"
 * - Generates realistic deterministic weather for ANY other city name
 */
function generateFallbackData(cityInput, daysCount) {
    const clean = (cityInput || "Pune").trim();
    const key = clean.toLowerCase();
    const requestedDays = Math.min(Math.max(Number(daysCount) || 7, 1), 14);

    // Exact Pune sample JSON (extended if user requests > 7 days)
    if (key === "pune") {
        const puneCopy = structuredClone(FALLBACK_DATA);
        while (puneCopy.dayTemp.length < requestedDays) {
            const last = puneCopy.dayTemp[puneCopy.dayTemp.length - 1];
            const [y, m, d] = last.date.split("-").map(Number);
            const nextDt = new Date(y, m - 1, d + 1);
            const iso = `${nextDt.getFullYear()}-${String(nextDt.getMonth() + 1).padStart(2, "0")}-${String(nextDt.getDate()).padStart(2, "0")}`;
            puneCopy.dayTemp.push({
                date: iso,
                minTemp: Number((last.minTemp + 0.2).toFixed(1)),
                maxTemp: Number((last.maxTemp - 0.1).toFixed(1)),
                avgTemp: Number((last.avgTemp + 0.1).toFixed(1))
            });
        }
        puneCopy.dayTemp = puneCopy.dayTemp.slice(0, requestedDays);
        return puneCopy;
    }

    const conditions = ["Sunny", "Partly cloudy", "Overcast clouds", "Light rain", "Smoky haze", "Thunderstorm", "Light snow"];
    const hash = hashString(key);
    const known = CITY_DIRECTORY[key];

    const cityName = known ? known.city : titleCase(clean);
    const region = known ? known.region : "Metropolitan Area";
    const country = known ? known.country : "Global";
    const condition = known ? known.condition : conditions[hash % conditions.length];
    const minBase = known ? known.minBase : 8 + (hash % 15);
    const maxBase = known ? known.maxBase : minBase + 7 + (hash % 7);
    const currentTemp = known ? known.temp : Number((minBase + (maxBase - minBase) * 0.45).toFixed(1));

    const startDate = new Date();
    const dayTemp = [];
    for (let i = 0; i < requestedDays; i++) {
        const dt = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
        const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
        const wave = Math.sin((i + (hash % 5)) * 0.9);
        const minT = Number((minBase + wave * 1.4).toFixed(1));
        const maxT = Number((maxBase + wave * 1.8).toFixed(1));
        const avgT = Number(((minT + maxT) / 2).toFixed(1));
        dayTemp.push({ date: iso, minTemp: minT, maxTemp: maxT, avgTemp: avgT });
    }

    return {
        dayTemp,
        weatherResponse: {
            city: cityName,
            country,
            region,
            condition,
            temperature: currentTemp
        }
    };
}

/** Map any condition text (case-insensitive) to a WEATHER_SVGS key */
function mapConditionToKey(condition = "") {
    const c = condition.toLowerCase();
    if (c.includes("thunder") || c.includes("storm") || c.includes("lightning")) return "thunderstorm";
    if (c.includes("snow") || c.includes("sleet") || c.includes("blizzard") || c.includes("frost")) return "snow";
    if (c.includes("rain") || c.includes("drizzle") || c.includes("shower")) return "rain";
    if (c.includes("haze") || c.includes("smok") || c.includes("mist") || c.includes("fog") || c.includes("dust")) return "smoky_haze";
    if (c.includes("partly") || c.includes("scattered") || c.includes("few clouds")) return "partly_cloudy";
    if (c.includes("cloud") || c.includes("overcast")) return "cloudy";
    if (c.includes("sun") || c.includes("clear")) return "sunny";
    return "smoky_haze";
}

/** Convert Celsius to selected unit */
function formatTemp(celsius, decimals = 1) {
    const val = currentUnit === "F" ? (celsius * 9) / 5 + 32 : celsius;
    return `${val.toFixed(decimals)}°`;
}

function convertTempNum(celsius) {
    return currentUnit === "F" ? (celsius * 9) / 5 + 32 : celsius;
}

/** Format YYYY-MM-DD into readable weekday + short date */
function parseDateLabel(dateStr, index) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const weekday = index === 0
        ? "Today"
        : dt.toLocaleDateString("en-US", { weekday: "short" });
    const shortDate = dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return { weekday, shortDate, fullDate: dt.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) };
}

/** Apply atmospheric background gradient for the active weather key */
function applyTheme(key) {
    const theme = WEATHER_SVGS[key]?.theme || WEATHER_SVGS.smoky_haze.theme;
    document.documentElement.style.setProperty("--bg-from", theme.from);
    document.documentElement.style.setProperty("--bg-via", theme.via);
    document.documentElement.style.setProperty("--bg-to", theme.to);
    document.getElementById("orb1").style.background = theme.orb1;
    document.getElementById("orb2").style.background = theme.orb2;
}

/** Show non-blocking toast notification */
let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMessage").textContent = message;
    toast.classList.remove("opacity-0", "translate-y-2");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-2");
    }, 2600);
}

/** Trigger standalone .svg file download */
function downloadSvg(key) {
    const item = WEATHER_SVGS[key];
    if (!item) return;
    const blob = new Blob([item.svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${item.filename}`);
}

/**
 * =========================================================================
 * 4. API FETCH WITH SMART FALLBACK
 * =========================================================================
 */
async function fetchWeather(city, days) {
    const cleanCity = (city || "Pune").trim();
    const url = `${apiBaseUrl}?city=${encodeURIComponent(cleanCity)}&days=${encodeURIComponent(days)}`;
    document.getElementById("endpointPreview").textContent = url.replace(/^https?:\/\//, "");

    setLoading(true);
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!data || !data.weatherResponse || !Array.isArray(data.dayTemp)) {
            throw new Error("Unexpected API schema");
        }

        currentData = data;
        isLiveApi = true;
        updateStatusPill(true);
    } catch (err) {
        // Smart dynamic fallback for the EXACT requested city & days
        isLiveApi = false;
        currentData = generateFallbackData(cleanCity, days);
        updateStatusPill(false);
    } finally {
        setLoading(false);
        renderDashboard();
    }
}

function setLoading(loading) {
    const btn = document.getElementById("fetchBtn");
    const spinner = document.getElementById("fetchSpinner");
    const text = document.getElementById("fetchBtnText");
    btn.disabled = loading;
    spinner.classList.toggle("hidden", !loading);
    text.textContent = loading ? "Fetching..." : "Search";
}

function updateStatusPill(live) {
    const pill = document.getElementById("statusPill");
    const dot = document.getElementById("statusDot");
    const text = document.getElementById("statusText");
    const retryBtn = document.getElementById("retryBtn");
    const lastUpdated = document.getElementById("lastUpdated");

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    lastUpdated.textContent = `Updated ${now}`;

    if (live) {
        pill.className = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200";
        dot.className = "w-2 h-2 rounded-full bg-emerald-400";
        text.textContent = "Live API";
        retryBtn.classList.add("hidden");
    } else {
        pill.className = "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200";
        dot.className = "w-2 h-2 rounded-full bg-amber-400";
        text.textContent = "Demo Mode (Local API Unreachable)";
        retryBtn.classList.remove("hidden");
    }
}

/** Detect user's current city via Geolocation + BigDataCloud Reverse Geocode */
async function detectCurrentLocation() {
    if (!navigator.geolocation) {
        showToast("Geolocation is not supported by your browser.");
        return;
    }

    const gpsIcon = document.getElementById("gpsIcon");
    const gpsSpinner = document.getElementById("gpsSpinner");
    const gpsBtn = document.getElementById("gpsBtn");

    gpsBtn.disabled = true;
    gpsIcon.classList.add("hidden");
    gpsSpinner.classList.remove("hidden");

    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            try {
                const { latitude, longitude } = pos.coords;
                const geoUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
                const res = await fetch(geoUrl);
                if (!res.ok) throw new Error("Reverse geocode failed");
                const geo = await res.json();
                const detectedCity = geo.city || geo.locality || geo.principalSubdivision;

                if (!detectedCity) {
                    throw new Error("City could not be determined");
                }

                document.getElementById("cityInput").value = detectedCity;
                const days = document.getElementById("daysSelect").value;
                showToast(`Detected location: ${detectedCity}`);
                await fetchWeather(detectedCity, days);
            } catch (err) {
                showToast("Could not determine city from GPS coordinates.");
            } finally {
                gpsBtn.disabled = false;
                gpsIcon.classList.remove("hidden");
                gpsSpinner.classList.add("hidden");
            }
        },
        (err) => {
            gpsBtn.disabled = false;
            gpsIcon.classList.remove("hidden");
            gpsSpinner.classList.add("hidden");
            if (err.code === err.PERMISSION_DENIED) {
                showToast("Location permission denied. Please enter a city manually.");
            } else {
                showToast("Unable to retrieve your location.");
            }
        },
        { timeout: 8000 }
    );
}

/**
 * =========================================================================
 * 5. RENDER DASHBOARD (HERO, CHART, FORECAST LIST)
 * =========================================================================
 */
function renderDashboard() {
    const { weatherResponse, dayTemp } = currentData;
    const condKey = mapConditionToKey(weatherResponse.condition);

    applyTheme(condKey);

    // Hero section
    document.getElementById("heroSvgContainer").innerHTML = WEATHER_SVGS[condKey].svg;
    document.getElementById("conditionLabel").textContent = weatherResponse.condition;
    document.getElementById("currentTemp").textContent = formatTemp(weatherResponse.temperature, 1);
    document.getElementById("currentUnit").textContent = currentUnit;
    document.getElementById("locationTitle").textContent = weatherResponse.city;
    document.getElementById("locationSub").textContent = `${weatherResponse.region}, ${weatherResponse.country}`;

    if (dayTemp.length > 0) {
        const today = dayTemp[0];
        const { fullDate } = parseDateLabel(today.date, 0);
        document.getElementById("heroDate").textContent = fullDate;

        const spread = convertTempNum(today.maxTemp) - convertTempNum(today.minTemp);
        document.getElementById("statHigh").textContent = formatTemp(today.maxTemp, 1);
        document.getElementById("statLow").textContent = formatTemp(today.minTemp, 1);
        document.getElementById("statAvg").textContent = formatTemp(today.avgTemp, 1);
        document.getElementById("statRange").textContent = `${spread.toFixed(1)}°`;
    }

    renderForecastList(dayTemp, condKey);
    renderTrendChart(dayTemp);
}

/** Render Multi-Day Forecast Rows */
function renderForecastList(dayTemp, condKey) {
    const listEl = document.getElementById("forecastList");
    document.getElementById("forecastCount").textContent = dayTemp.length;
    listEl.innerHTML = "";

    if (!dayTemp.length) return;

    const globalMin = Math.min(...dayTemp.map(d => d.minTemp));
    const globalMax = Math.max(...dayTemp.map(d => d.maxTemp));
    const totalSpan = Math.max(globalMax - globalMin, 1);

    dayTemp.forEach((day, idx) => {
        const { weekday, shortDate } = parseDateLabel(day.date, idx);
        const leftPct = ((day.minTemp - globalMin) / totalSpan) * 100;
        const widthPct = Math.max(((day.maxTemp - day.minTemp) / totalSpan) * 100, 10);

        const row = document.createElement("div");
        row.className = "glass-subtle rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-3 transition";
        row.innerHTML = `
            <div class="w-20 flex-shrink-0">
                <p class="text-sm font-semibold text-white leading-tight">${weekday}</p>
                <p class="text-[11px] text-slate-400">${shortDate}</p>
            </div>
            <div class="w-9 h-9 flex-shrink-0 flex items-center justify-center">
                ${WEATHER_SVGS[condKey].svg.replace('width="120" height="120"', 'width="36" height="36"')}
            </div>
            <div class="flex-1 flex items-center gap-2 min-w-0">
                <span class="text-xs font-medium text-sky-300 w-10 text-right">${formatTemp(day.minTemp, 1)}</span>
                <div class="flex-1 h-2 rounded-full bg-slate-900/70 relative overflow-hidden">
                    <div class="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-rose-400" style="left: ${leftPct}%; width: ${widthPct}%;"></div>
                </div>
                <span class="text-xs font-semibold text-rose-300 w-10">${formatTemp(day.maxTemp, 1)}</span>
            </div>
            <span class="hidden sm:inline-flex text-[11px] font-medium px-2 py-0.5 rounded-lg bg-amber-400/15 text-amber-200 border border-amber-300/20 whitespace-nowrap">
                Avg ${formatTemp(day.avgTemp, 1)}
            </span>
        `;
        listEl.appendChild(row);
    });
}

/** Render Custom Responsive SVG Multi-Line/Area Temperature Chart */
function renderTrendChart(dayTemp) {
    const svg = document.getElementById("tempChartSvg");
    const tooltip = document.getElementById("chartTooltip");
    svg.innerHTML = "";

    if (!dayTemp.length) return;

    const W = 600, H = 260;
    const padL = 42, padR = 24, padT = 20, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const vals = dayTemp.flatMap(d => [convertTempNum(d.minTemp), convertTempNum(d.maxTemp)]);
    const minV = Math.floor(Math.min(...vals) - 2);
    const maxV = Math.ceil(Math.max(...vals) + 2);
    const rangeV = Math.max(maxV - minV, 1);

    const getX = (i) => dayTemp.length === 1 ? padL + plotW / 2 : padL + (i / (dayTemp.length - 1)) * plotW;
    const getY = (v) => padT + plotH - ((v - minV) / rangeV) * plotH;

    // Defs for gradient area
    const defs = `
        <defs>
            <linearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fb7185" stop-opacity="0.22"/>
                <stop offset="50%" stop-color="#fcd34d" stop-opacity="0.10"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.18"/>
            </linearGradient>
        </defs>
    `;

    // Horizontal gridlines (4 steps)
    let gridHtml = "";
    for (let s = 0; s <= 4; s++) {
        const v = minV + (rangeV * s) / 4;
        const y = getY(v);
        gridHtml += `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#94a3b8" font-size="11">${Math.round(v)}°</text>
        `;
    }

    // Points
    const maxPts = dayTemp.map((d, i) => [getX(i), getY(convertTempNum(d.maxTemp))]);
    const avgPts = dayTemp.map((d, i) => [getX(i), getY(convertTempNum(d.avgTemp))]);
    const minPts = dayTemp.map((d, i) => [getX(i), getY(convertTempNum(d.minTemp))]);

    const toPath = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const areaPath = `${toPath(maxPts)} ${minPts.slice().reverse().map(p => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} Z`;

    // X-axis labels
    let xLabels = "";
    dayTemp.forEach((d, i) => {
        const { weekday } = parseDateLabel(d.date, i);
        xLabels += `<text x="${getX(i)}" y="${H - 10}" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="500">${weekday}</text>`;
    });

    // Data point dots + invisible hover columns
    let dotsHtml = "";
    let hoverZones = "";
    const colW = dayTemp.length > 1 ? plotW / (dayTemp.length - 1) : plotW;

    dayTemp.forEach((d, i) => {
        const x = getX(i);
        dotsHtml += `
            <circle cx="${x}" cy="${maxPts[i][1]}" r="4" fill="#fb7185" stroke="#0f172a" stroke-width="1.5"/>
            <circle cx="${x}" cy="${avgPts[i][1]}" r="3.5" fill="#fcd34d" stroke="#0f172a" stroke-width="1.5"/>
            <circle cx="${x}" cy="${minPts[i][1]}" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>
        `;
        hoverZones += `<rect data-idx="${i}" x="${x - colW / 2}" y="${padT}" width="${colW}" height="${plotH}" fill="transparent" class="cursor-pointer chart-hit"/>`;
    });

    svg.innerHTML = `
        ${defs}
        ${gridHtml}
        <path d="${areaPath}" fill="url(#bandGrad)"/>
        <path d="${toPath(maxPts)}" fill="none" stroke="#fb7185" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toPath(avgPts)}" fill="none" stroke="#fcd34d" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path d="${toPath(minPts)}" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line id="chartCrosshair" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="rgba(255,255,255,0.3)" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>
        ${dotsHtml}
        ${xLabels}
        ${hoverZones}
    `;

    // Attach hover/touch listeners for interactive tooltip
    const crosshair = document.getElementById("chartCrosshair");
    const container = document.getElementById("chartContainer");

    svg.querySelectorAll(".chart-hit").forEach(rect => {
        const showTip = (e) => {
            const idx = Number(rect.dataset.idx);
            const d = dayTemp[idx];
            const { weekday, shortDate } = parseDateLabel(d.date, idx);
            const xSvg = getX(idx);

            crosshair.setAttribute("x1", xSvg);
            crosshair.setAttribute("x2", xSvg);
            crosshair.setAttribute("opacity", "1");

            document.getElementById("ttDate").textContent = `${weekday}, ${shortDate}`;
            document.getElementById("ttMax").textContent = formatTemp(d.maxTemp, 1);
            document.getElementById("ttAvg").textContent = formatTemp(d.avgTemp, 1);
            document.getElementById("ttMin").textContent = formatTemp(d.minTemp, 1);

            const rectBox = container.getBoundingClientRect();
            const pctX = xSvg / W;
            let leftPx = pctX * rectBox.width + 12;
            if (pctX > 0.65) leftPx = pctX * rectBox.width - 130;

            tooltip.style.left = `${Math.max(8, leftPx)}px`;
            tooltip.style.top = `16px`;
            tooltip.classList.remove("opacity-0");
        };

        const hideTip = () => {
            crosshair.setAttribute("opacity", "0");
            tooltip.classList.add("opacity-0");
        };

        rect.addEventListener("mouseenter", showTip);
        rect.addEventListener("touchstart", showTip, { passive: true });
        rect.addEventListener("mouseleave", hideTip);
    });
}

/**
 * =========================================================================
 * 6. SVG ICONS GALLERY MODAL
 * =========================================================================
 */
function populateSvgGallery() {
    const grid = document.getElementById("svgGalleryGrid");
    grid.innerHTML = "";

    Object.entries(WEATHER_SVGS).forEach(([key, item]) => {
        const card = document.createElement("div");
        card.className = "glass-subtle rounded-2xl p-4 flex flex-col items-center text-center gap-3";
        card.innerHTML = `
            <div class="w-24 h-24 rounded-2xl bg-slate-900/50 border border-white/10 flex items-center justify-center p-2">
                ${item.svg}
            </div>
            <div>
                <p class="text-sm font-semibold text-white">${item.label}</p>
                <p class="text-[11px] text-slate-400 font-mono">${item.filename}</p>
            </div>
            <div class="flex items-center gap-2 w-full pt-1">
                <button type="button" data-preview="${key}" class="flex-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition cursor-pointer">
                    Preview
                </button>
                <button type="button" data-download="${key}" class="flex-1 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-xs font-medium text-amber-200 transition cursor-pointer">
                    Download .svg
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll("[data-download]").forEach(btn => {
        btn.addEventListener("click", () => downloadSvg(btn.dataset.download));
    });

    grid.querySelectorAll("[data-preview]").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.preview;
            currentData.weatherResponse.condition = WEATHER_SVGS[key].sampleCondition;
            renderDashboard();
            closeModal();
            showToast(`Previewing "${WEATHER_SVGS[key].sampleCondition}" theme`);
        });
    });
}

function openModal() {
    const modal = document.getElementById("svgModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeModal() {
    const modal = document.getElementById("svgModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

/**
 * =========================================================================
 * 7. EVENT LISTENERS & INITIALIZATION
 * =========================================================================
 */
document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("cityInput").value;
    const days = document.getElementById("daysSelect").value;
    fetchWeather(city, days);
});

document.getElementById("daysSelect").addEventListener("change", () => {
    const city = document.getElementById("cityInput").value;
    const days = document.getElementById("daysSelect").value;
    fetchWeather(city, days);
});

document.getElementById("gpsBtn").addEventListener("click", detectCurrentLocation);

document.querySelectorAll(".city-pill").forEach(btn => {
    btn.addEventListener("click", () => {
        const city = btn.dataset.city;
        document.getElementById("cityInput").value = city;
        const days = document.getElementById("daysSelect").value;
        fetchWeather(city, days);
    });
});

document.getElementById("retryBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;
    const days = document.getElementById("daysSelect").value;
    fetchWeather(city, days);
});

// API & CORS Setup Modal
const corsModal = document.getElementById("corsModal");
document.getElementById("openCorsModalBtn").addEventListener("click", () => {
    document.getElementById("apiBaseInput").value = apiBaseUrl;
    corsModal.classList.remove("hidden");
    corsModal.classList.add("flex");
});
document.getElementById("closeCorsModalBtn").addEventListener("click", () => {
    corsModal.classList.add("hidden");
    corsModal.classList.remove("flex");
});
corsModal.addEventListener("click", (e) => {
    if (e.target.id === "corsModal") {
        corsModal.classList.add("hidden");
        corsModal.classList.remove("flex");
    }
});
document.getElementById("saveApiBaseBtn").addEventListener("click", () => {
    const val = document.getElementById("apiBaseInput").value.trim();
    if (val) {
        apiBaseUrl = val;
        corsModal.classList.add("hidden");
        corsModal.classList.remove("flex");
        showToast("API endpoint updated");
        fetchWeather(document.getElementById("cityInput").value, document.getElementById("daysSelect").value);
    }
});

document.getElementById("unitC").addEventListener("click", () => {
    if (currentUnit === "C") return;
    currentUnit = "C";
    document.getElementById("unitC").className = "px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/15 text-white transition cursor-pointer";
    document.getElementById("unitF").className = "px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer";
    renderDashboard();
});

document.getElementById("unitF").addEventListener("click", () => {
    if (currentUnit === "F") return;
    currentUnit = "F";
    document.getElementById("unitF").className = "px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/15 text-white transition cursor-pointer";
    document.getElementById("unitC").className = "px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer";
    renderDashboard();
});

document.getElementById("openSvgModalBtn").addEventListener("click", openModal);
document.getElementById("openSvgModalBtnMobile").addEventListener("click", openModal);
document.getElementById("closeSvgModalBtn").addEventListener("click", closeModal);
document.getElementById("svgModal").addEventListener("click", (e) => {
    if (e.target.id === "svgModal") closeModal();
});

// Initialize on load
window.addEventListener("DOMContentLoaded", () => {
    populateSvgGallery();
    fetchWeather("pune", 7);
});