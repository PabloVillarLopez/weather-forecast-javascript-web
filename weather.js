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

console.log(semana[0].averageTemperature());

const averageMax = week.reduce((counter, day) => counter + day.tempMax, 0) / week.length;
const averageMin = week.reduce((counter, day) => counter + day.tempMin, 0) / week.length;

console.log("Media de temperaturas máximas: ", averageMax);
console.log("Media de temperaturas mínimas: ", averageMin);