const weather = {
    tempMin: 5.0,
    tempMax: 25.0,
    generalWeather: "soleado",
    windSpeed: 50.0,
    averageTemperature() {
        return (this.tempMin + this.tempMax) / 2;
    }
};