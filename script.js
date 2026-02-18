let cityInput = document.getElementById("cityInput");
let cityTemp = document.getElementById("cityTemp");
let cityWind = document.getElementById("cityWind");
let cityHumidity = document.getElementById("cityHumidity");
let weatherImg = document.getElementById("weatherImg");

async function fetchData() {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&units=metric&appid=0ca5212f95054b86b4c61cc0f2099bb3`,
  );
  const data = await response.json();
  console.log(data);

  cityName.innerHTML = data.name;
  cityTemp.innerHTML = `🌡 Temperature: ${data.main.temp} °C`;
  cityWind.innerHTML = `🌬 Wind Speed: ${data.wind.speed} m/s`;
  cityHumidity.innerHTML = `💧 Humidity: ${data.main.humidity}%`;
  const weatherIcon = data.weather[0].main;

  let imageURL = "";
  switch (weatherIcon) {
    case "Clouds":
      imageURL = "./weatherImages/clouds.jpg";
      break;
    case "Rain":
      imageURL = "./weatherImages/sun&cloud.jpg";
      break;
    case "Clear":
      imageURL = "./weatherImages/sunny.jpg";
      break;
    case "Snow":
      imageURL = "./weatherImages/snow.jpg";
      break;
    default:
      imageURL = "./weatherImages/sun&cloud.jpg";
  }
  weatherImg.src = imageURL;
  console.log(weatherImg.src)
}
