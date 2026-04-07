let cityInput = document.getElementById("city_input"),
    searchbtn = document.getElementById("search-btn"),
    api_Key = "423698de4d561c1cbc97b988b8f6ede5",
   currentWeatherCard = document.querySelector('.weather-left .card:first-child');
    ForecastCard = document.querySelector('.day-forecast');


// Function 1: Get City Coordinates
async function getcityCoordinates() {
    let cityName = cityInput.value.trim();
    cityInput.value = "";

    if (!cityName) return;

    try {
        let geoRes = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${api_Key}`
        );

        let geoData = await geoRes.json();

        if (geoData.length === 0) {
            alert("City not found!");
            return;
        }

        // let lat = geoData[0].lat;
        // let lon = geoData[0].lon;
        let { name, lat, lon, country, state } = geoData[0];

        // Call second function
        getWeatherData(name, lat, lon, country, state);

    } catch (error) {
        console.log("Error fetching coordinates:", error);
    }
}


// Function 2: Get Weather Data
function getWeatherData(name, lat, lon, country, state) {
    let forecast_url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${api_Key}&units=metric`,
        weather_url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_Key}&units=metric`;
    days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    fetch(weather_url).then(res => res.json()).then(data => {
        // console.log(data);

        let date = new Date();
        currentWeatherCard.innerHTML = `
            <div class="current-weather">
                <div class="details">
                    <p>Now</p>
                    <h2>${data.main.temp.toFixed(2)}&deg;C</h2>
                    <p>${data.weather[0].description}</p>
                            
                </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
                    </div>
                </div>
                <hr>
                <div class="card-footer">
                    <p><i class="bi bi-calendar"></i> ${days[date.getDay()]},${date.getDate()},${months[date.getMonth()]} ${date.getFullYear()}</p>
                    <p><i class="bi bi-geo-alt"></i> ${name}, ${country}</p>
                </div>`;


    }).catch(err => console.log("Error fetching weather data:", err));



    fetch(forecast_url)
  .then(res => res.json())
  .then(data => {

    ForecastCard.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {

      let date = new Date(data.list[i].dt_txt);

      ForecastCard.innerHTML +=`
        <div class="forecast-item">
            <div class="icon-wrap">
                <img src="https://openweathermap.org/img/wn/${data.list[i].weather[0].icon}.png" alt="">
                <span>${(data.list[i].main.temp - 273.15).toFixed(2)}&deg;C</span>
            </div>
            <p>${date.getDate()} ${months[date.getMonth()]}</p>
            <p>${days[date.getDay()]}</p>
        </div>
      `;
    }
    

  })
  .catch(err => console.log(err));
}





// Button Click Event
searchbtn.addEventListener("click", getcityCoordinates);