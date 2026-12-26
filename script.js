const searchInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-btn");
const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temp");
const weatherCondition = document.querySelector("#condition");
const humidity = document.querySelector("#humidity-value");
const windSpeed = document.querySelector("#wind-value");
const weatherIcon = document.querySelector("#weather-icon");

async function getData(){
let enteredCity = searchInput.value.trim();
 
    if (enteredCity === "") {
        console.log("Please enter a city name");
        return;
    }

    let URL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(enteredCity)}&count=1&language=en&format=json` ;
try {
 let response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }
    let data = await response.json();

     if (!data.results || data.results.length === 0) {
          cityName.innerText = "City not found!";
          temperature.innerText = "Error";
humidity.innerText = "Data not found!";
windSpeed.innerText =  "Data not found!";
 weatherCondition.innerText =  "Data not found!";;
            return;
      }

      let cityData = data.results[0];
     cityName.innerText = cityData.name;

    let latitude = data.results[0].latitude;
let longitude = data.results[0].longitude;

let URL2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto` ;
  
try {
  let response2 = await fetch(URL2);
  if (!response2.ok) {
    throw new Error(`Weather request failed: ${response2.status}`);
  }

  let data2 = await response2.json();

temperature.innerText = `${data2.current.temperature_2m}°C`;
humidity.innerText = `${data2.current.relative_humidity_2m}%`;
windSpeed.innerText = `${data2.current.wind_speed_10m} km/h`;

let weather_code = data2.current.weather_code;
switch(weather_code) {
    case 0:
    case 1:
        weatherIcon.className = "fa-solid fa-sun";
        break;

    case 2:
        weatherIcon.className = "fa-solid fa-cloud-sun";
        break;

    case 3:
        weatherIcon.className = "fa-solid fa-cloud";
        break;

    case 45:
    case 48:
        weatherIcon.className = "fa-solid fa-smog";
        break;

    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
        weatherIcon.className = "fa-solid fa-cloud-rain";
        break;

    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
        weatherIcon.className = "fa-solid fa-snowflake";
        break;

    case 95:
    case 96:
    case 99:
        weatherIcon.className = "fa-solid fa-cloud-bolt";
        break;

    default:
        weatherIcon.className = "fa-solid fa-cloud";
        break;
}
switch(weather_code){
    case 0 : 
    weatherCondition.innerText = "Clear sky";   
    break;
    case 1 : 
    weatherCondition.innerText = "Mainly Clear";
    break; 
    case 2 : 
    weatherCondition.innerText = "Partly cloudy"; 
    break;
    case 3 : 
    weatherCondition.innerText = "Overcast";
    break;
    case 45 :
    case 48 :
    weatherCondition.innerText = "Fog";
    break;  
    case 51 :
    case 53 :
    case 55 :
    weatherCondition.innerText = "Drizzle"; 
    break;
    case 61 :
    case 63 :
    case 65 :
    weatherCondition.innerText = "Rain"; 
    break;
    case 71 :
    case 73 :
    case 75 :
    weatherCondition.innerText = "Snow"; 
    break;
    case 95:
    weatherCondition.innerText = "Thunderstorm"; 
    break;
        case 56:
    case 57:
        weatherCondition.innerText = "Freezing drizzle";
        break;

    case 66:
    case 67:
        weatherCondition.innerText = "Freezing rain";
        break;

    case 77:
        weatherCondition.innerText = "Snow grains";
        break;

    case 80:
    case 81:
    case 82:
        weatherCondition.innerText = "Rain showers";
        break;

    case 85:
    case 86:
        weatherCondition.innerText = "Snow showers";
        break;

    case 96:
    case 99:
        weatherCondition.innerText = "Thunderstorm with hail";
        break;

    default:
        weatherCondition.innerText = "Unknown weather condition";
        break;
    
}
} catch (error) {
  console.log("Error fetching Weather data:", error);
}


} catch (error){
console.log("Error fetching geocoding data:", error);
}

}

searchButton.addEventListener("click" , () => {
    getData();
})

searchInput.addEventListener("keydown" , (event) => {
     if(event.key === "Enter"){
  getData();
     }
})
