const conversionType = document.getElementById("conversionType");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const inputValue = document.getElementById("inputValue");

const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");

const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const conversionCount = document.getElementById("conversionCount");
const historyCount = document.getElementById("historyCount");
const lastType = document.getElementById("lastType");

const darkModeBtn = document.getElementById("darkModeBtn");

let totalConversions =
    Number(localStorage.getItem("totalConversions")) || 0;

let history =
    JSON.parse(localStorage.getItem("conversionHistory")) || [];

/* -------------------------
   UNITS
-------------------------- */

const units = {

    length: ["m", "km", "cm", "mm"],

    weight: ["kg", "g", "lb"],

    temperature: ["C", "F", "K"],

    area: ["m²", "km²"],

    speed: ["km/h", "m/s"]

};

/* -------------------------
   LOAD UNITS
-------------------------- */

function loadUnits() {

    const type =
        conversionType.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[type].forEach(unit => {

        fromUnit.innerHTML +=
            `<option>${unit}</option>`;

        toUnit.innerHTML +=
            `<option>${unit}</option>`;
    });

    if (units[type].length > 1) {

        toUnit.selectedIndex = 1;
    }
}

loadUnits();

/* -------------------------
   CONVERSION LOGIC
-------------------------- */

function convertValue() {

    const type =
        conversionType.value;

    const value =
        parseFloat(inputValue.value);

    if (isNaN(value)) {

        alert("Enter a value");
        return;
    }

    const from =
        fromUnit.value;

    const to =
        toUnit.value;

    let converted = value;

    /* LENGTH */

    if (type === "length") {

        const meters = {

            m: 1,
            km: 1000,
            cm: 0.01,
            mm: 0.001
        };

        converted =
            value *
            meters[from] /
            meters[to];
    }

    /* WEIGHT */

    if (type === "weight") {

        const kg = {

            kg: 1,
            g: 0.001,
            lb: 0.453592
        };

        converted =
            value *
            kg[from] /
            kg[to];
    }

    /* TEMPERATURE */

    if (type === "temperature") {

        let celsius;

        if (from === "C") {

            celsius = value;
        }

        if (from === "F") {

            celsius =
                (value - 32) * 5 / 9;
        }

        if (from === "K") {

            celsius =
                value - 273.15;
        }

        if (to === "C") {

            converted = celsius;
        }

        if (to === "F") {

            converted =
                (celsius * 9 / 5) + 32;
        }

        if (to === "K") {

            converted =
                celsius + 273.15;
        }
    }

    /* AREA */

    if (type === "area") {

        const areaMap = {

            "m²": 1,

            "km²": 1000000
        };

        converted =
            value *
            areaMap[from] /
            areaMap[to];
    }

    /* SPEED */

    if (type === "speed") {

        const speedMap = {

            "km/h": 1,

            "m/s": 3.6
        };

        converted =
            value *
            speedMap[from] /
            speedMap[to];
    }

    converted =
        Number(converted.toFixed(4));

    result.innerHTML =
        `${value} ${from}
         =
         ${converted} ${to}`;

    saveHistory(
        value,
        from,
        converted,
        to,
        type
    );
}

/* -------------------------
   HISTORY
-------------------------- */

function saveHistory(
    value,
    from,
    converted,
    to,
    type
) {

    history.unshift({

        value,
        from,
        converted,
        to,
        type
    });

    if (history.length > 10) {

        history.pop();
    }

    totalConversions++;

    localStorage.setItem(
        "conversionHistory",
        JSON.stringify(history)
    );

    localStorage.setItem(
        "totalConversions",
        totalConversions
    );

    renderHistory();
}

/* -------------------------
   RENDER HISTORY
-------------------------- */

function renderHistory() {

    if (history.length === 0) {

        historyList.innerHTML =

            `<p class="empty-text">
                No conversions yet
             </p>`;
    }

    else {

        historyList.innerHTML = "";

        history.forEach(item => {

            historyList.innerHTML +=

            `<div class="history-item">

                <strong>
                ${item.type.toUpperCase()}
                </strong>

                <br>

                ${item.value} ${item.from}

                →

                ${item.converted} ${item.to}

            </div>`;
        });
    }

    conversionCount.textContent =
        totalConversions;

    historyCount.textContent =
        history.length;

    lastType.textContent =
        history.length > 0
            ? history[0].type
            : "-";
}

renderHistory();

/* -------------------------
   SWAP
-------------------------- */

function swapUnits() {

    const temp =
        fromUnit.value;

    fromUnit.value =
        toUnit.value;

    toUnit.value =
        temp;
}

/* -------------------------
   CLEAR INPUTS
-------------------------- */

function clearInputs() {

    inputValue.value = "";

    result.innerHTML =
        "Enter values and click Convert";
}

/* -------------------------
   CLEAR HISTORY
-------------------------- */

function clearHistory() {

    if (
        !confirm(
            "Clear conversion history?"
        )
    ) return;

    history = [];

    localStorage.removeItem(
        "conversionHistory"
    );

    renderHistory();
}

/* -------------------------
   DARK MODE
-------------------------- */

function toggleTheme() {

    document.body.classList.toggle(
        "light-mode"
    );

    const isLight =
        document.body.classList.contains(
            "light-mode"
        );

    localStorage.setItem(
        "theme",
        isLight
            ? "light"
            : "dark"
    );

    const text =
        document.getElementById(
            "themeText"
        );

    if (isLight) {

        text.textContent =
            "Switch to Dark";

    } else {

        text.textContent =
            "Switch to Light";
    }
}

if (
    localStorage.getItem("theme")
    === "light"
) {

    document.body.classList.add(
        "light-mode"
    );

    document.getElementById(
        "themeText"
    ).textContent =
        "Switch to Dark";
}

/* -------------------------
   EVENTS
-------------------------- */

conversionType.addEventListener(
    "change",
    loadUnits
);

convertBtn.addEventListener(
    "click",
    convertValue
);

swapBtn.addEventListener(
    "click",
    swapUnits
);

clearBtn.addEventListener(
    "click",
    clearInputs
);

clearHistoryBtn.addEventListener(
    "click",
    clearHistory
);

darkModeBtn.addEventListener(
    "click",
    toggleTheme
);