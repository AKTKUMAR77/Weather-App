const APIkey = `f2e78d08c821f93ae747375b344c76f0`
const cityName = document.getElementById("cityName")
const City = document.getElementById("City")
const Temperature = document.getElementById("Temperature")
const Emoji = document.getElementById("Emoji")
const Weather = document.getElementById("Weather")

console.log("Hello")

function atStart(){
    let city = "New Delhi"
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`)
                .then(response => {
                    if(!response.ok){
                        throw new error("Response Error");
                    }
                    return response.json();
                })
                .then(data => {
                    console.log(data);
                    City.textContent = `${city}`;
                    Temperature.textContent = `${(data.main.temp-273.15).toFixed(1)}°C`;
                    const main = data.weather[0].description.toLowerCase();
                    console.log(main)
                    if (main.includes("thunderstorm")) {Emoji.textContent = "⛈️";Weather.textContent= "Thunderstorm"}
                    else if (main.includes("drizzle")) {Emoji.textContent = "🌦️";Weather.textContent= "Drizzle"}
                    else if (main.includes("rain")) {Emoji.textContent = "🌧️";Weather.textContent= "Rain"}
                    else if (main.includes("snow")) {Emoji.textContent = "❄️";Weather.textContent= "Snow"}
                    else if (main.includes("mist")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("haze")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("smoke")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("dust")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("fog")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("sand")) {Emoji.textContent = "⌛";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("dust")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("ash")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("squalls")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("tornado")) {Emoji.textContent = "🌪️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}                     
                    else if (main.includes("clear")) {Emoji.textContent = "☀️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}                     
                    else if (main.includes("clouds")) {Emoji.textContent = "⛅";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}                     
                    else {Emoji.textContent = "⁉️";Weather.textContent= `UFO Maybe..`};
                })
                .catch(error => {
                    console.error(error);
                    City.textContent = "Enter Valid City";
                    Temperature.textContent = "";
                    Emoji.textContent = "";
                    Weather.textContent = "";
                });
}
atStart();




function showCityData(){
    let city = cityName.value;
    console.log(city);
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`)
                .then(response => {
                    if(!response.ok){
                        throw new error("Response Error");
                    }
                    return response.json();
                })
                .then(data => {
                    console.log(data);
                    City.textContent = `${city}`;
                    Temperature.textContent = `${(data.main.temp-273.15).toFixed(1)}°C`;
                    const main = data.weather[0].description.toLowerCase();
                    console.log(main)
                    if (main.includes("thunderstorm")) {Emoji.textContent = "⛈️";Weather.textContent= "Thunderstorm"}
                    else if (main.includes("drizzle")) {Emoji.textContent = "🌦️";Weather.textContent= "Drizzle"}
                    else if (main.includes("rain")) {Emoji.textContent = "🌧️";Weather.textContent= "Rain"}
                    else if (main.includes("snow")) {Emoji.textContent = "❄️";Weather.textContent= "Snow"}
                    else if (main.includes("mist")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("haze")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("smoke")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("dust")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("fog")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("sand")) {Emoji.textContent = "⌛";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("dust")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("ash")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("squalls")) {Emoji.textContent = "🌫️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}  
                    else if (main.includes("tornado")) {Emoji.textContent = "🌪️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}     
                    else if (main.includes("clear")) {Emoji.textContent = "☀️";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}                     
                    else if (main.includes("clouds")) {Emoji.textContent = "⛅";Weather.textContent= `${main.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")}`}                   
                    else {Emoji.textContent = "⁉️";Weather.textContent= `UFO Maybe..`};                
                })
                .catch(error => {
                    console.error(error);
                    console.error(error);
                    City.textContent = "Enter Valid City";
                    Temperature.textContent = "";
                    Emoji.textContent = "";
                    Weather.textContent = "";
                });
    
}

