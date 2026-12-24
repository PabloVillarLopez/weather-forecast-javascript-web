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