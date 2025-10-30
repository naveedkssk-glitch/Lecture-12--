
const weatherRes = new Promise((resolve, reject) => {
    if (5 == 5) {
        resolve()
    } else {
        reject()
    }
})

console.log(weatherRes)

function getWeather() {
    const inputRef = document.querySelector("#cityName")
    const cityName = inputRef.value
    const res = axios.get(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityName}`)

    res.then((data) => {
        const weather = data.data.current.temp_c
        const divRef = document.querySelector("#weather")
        divRef.innerHTML = `
        <h2>Weather Information</h2>
        <p>Temperature is: ${weather}</p>
        <p>Farenteit is: ${data.data.current.temp_f}</p>
        <p>Wind speed is: ${data.data.current.wind_mph}</p>
        <p>Wind speed is: ${data.data.current.wind_kph}</p>
        <p>Humidity is: ${data.data.current.humidity}</p>
        <p>Feel like_c is: ${data.data.current.feelslike_c}</p>
        <p>Heat index_c is: ${data.data.current.heatindex_c}</p>
        <p>Dew point_c is: ${data.data.current.dewpoint_c}</p>
        <p>Wind degree is: ${data.data.current.wind_degree}</p>
        <p>Cloud is: ${data.data.current.cloud}</p>

        `

    })
        .catch((error) => {
            console.log("catch")
            console.log(error)
        })
}