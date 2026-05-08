
const input = document.getElementById("txtBox");

console.log(input.value) ;

const btn = document.getElementById("btn");


btn.addEventListener("click", function() {
  const city = input.value ;
  // console.log(city)// code that runs when clicked


  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=API_KEY_HERE`) 
    .then(function(response){
       return response.json()

    })
    .then(function(data){
    const results = document.getElementById("weather-result")
    const temp = Math.round(data.main.temp - 273.15)
    results.innerHTML = `
        <h2>${data.name}</h2>
         <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        <p>${data.weather[0].description}</p>
        <h2>${temp}°C</h2>
    `
})
    .catch(function(error){
        console.log(error)
    })
})



