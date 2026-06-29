const btn = document.getElementById("btn");

btn.addEventListener("click", async (e) => {

    e.preventDefault();

    const city = document.getElementById("city").value;

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=cbea8be86625e4f90f67ab796d471f6f&units=metric`);

    const result = await response.json();

    console.log(result);

    document.getElementById("cityName").innerText = result.name;
    document.getElementById("temp").innerText = result.main.temp + " °C";
    document.getElementById("condition").innerText = "Weather : " + result.weather[0].main;
    document.getElementById("humidity").innerText = "Humidity : " + result.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind Speed : " + result.wind.speed + " m/s";
    document.getElementById("pressure").innerText = "Pressure :" + result.main.pressure + " hPa";
    document.getElementById("country").innerText = "Country :" + result.sys.country ;


});