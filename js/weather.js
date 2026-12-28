const weather = {
    tempMin: 5.0,
    tempMax: 25.0,
    generalWeather: "soleado",
    windSpeed: 50.0,
    averageTemperature() {
        return (this.tempMin + this.tempMax) / 2;
    }
};

function createWeather(tempMin, tempMax, generalWeather, windSpeed) {
    return {
        tempMin,
        tempMax,
        generalWeather,
        windSpeed,
        averageTemperature() {
            return (this.tempMin + this.tempMax) / 2;
        }
    };
}

const week = [
    createWeather(5.0, 25.0, "soleado", 50.0),
    createWeather(6.0, 22.0, "parcialmente nublado", 20.0),
    createWeather(4.0, 18.0, "nublado", 15.0),
    createWeather(3.0, 14.0, "lluvia", 30.0),
    createWeather(2.0, 12.0, "lluvia", 25.0),
    createWeather(-2.0, 6.0, "nieve", 35.0),
    createWeather(1.0, 15.0, "soleado", 10.0)
];

console.log(week[0].averageTemperature());

//const averageMax = week.reduce((counter, day) => counter + day.tempMax, 0) / week.length;
//const averageMin = week.reduce((counter, day) => counter + day.tempMin, 0) / week.length;

function calculateAverageWeek(days) {
    if (!Array.isArray(days) || days.length === 0) {
        return {averageMax: 0, averageMin: 0};
    }
    
    const totals = days.reduce(
        (counter, day) => {
            counter.max += day.tempMax;
            counter.min += day.tempMin;
            return counter;
        },
        {max: 0, min: 0}
    );

    return {
        averageMax: totals.max / days.length,
        averageMin: totals.min / days.length
    };
}

//console.log("Media de temperaturas máximas: ", averageMax);
//console.log("Media de temperaturas mínimas: ", averageMin);

const WEATHER_ICONS = {
    "soleado": "../images/icono_soleado.png",
    "parcialmente nublado": "../images/icono_parcialmente_nublado.png",
    "nublado": "../images/icono_nublado.png",
    "lluvia": "../images/icono_lluvia.png",
    "nieve": "../images/icono_nieve.png"
};

const WEEK_DAYS = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo"
];

function createDayCard(dayObj, dayName) {
    const article = document.createElement("article");
    article.className = "card";

    const title = document.createElement("h2");
    title.className = "card_day";
    title.textContent = dayName;

    const img = document.createElement("img");
    img.className = "card_icon";
    img.src = WEATHER_ICONS[dayObj.generalWeather] || "";
    img.alt = `Clima ${dayObj.generalWeather}`;

    const weather = document.createElement("p");
    weather.className = "weather_card";
    weather.textContent = dayObj.generalWeather;

    const temps = document.createElement("div");
    temps.className = "temps_card";

    const min = document.createElement("span");
    min.textContent = `Min: ${dayObj.tempMin.toFixed(1)} °C`;

    const max = document.createElement("span");
    max.textContent = `Max: ${dayObj.tempMax.toFixed(1)} °C`;

    temps.append(min, max);

    const average = document.createElement("p");
    average.className = "average_card";
    average.textContent = `Media: ${dayObj.averageTemperature().toFixed(1)} °C`;

    const wind = document.createElement("p");
    wind.className = "wind_card";
    wind.textContent = `Viento: ${dayObj.windSpeed} km/h`;

    article.append(title, img, weather, temps, average, wind);
    return article;
}

function renderForecast(days) {
    const grid = document.getElementById("forecast-grid");
    const elementMaxAverage = document.getElementById("max-average");
    const elementMinAverage = document.getElementById("min-average");

    if (!grid || !elementMaxAverage || !elementMinAverage) return;

    const {averageMax, averageMin} = calculateAverageWeek(days);
    elementMaxAverage.textContent = `${averageMax.toFixed(1)} °C`;
    elementMinAverage.textContent = `${averageMin.toFixed(1)} °C`;

    grid.replaceChildren();

    days.forEach((dayObj, index) => {
        const dayName = WEEK_DAYS[index] || `Día ${index + 1}`;
        grid.appendChild(createDayCard(dayObj, dayName));
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderForecast(week);
});