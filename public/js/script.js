let select = document.getElementById("city-select")

select.value=""

select.addEventListener("change", function () {
    if(!this.value) return

    let city = this.value
    let url = "https://www.prevision-meteo.ch/services/json/" + city
    fetch(url)
        .then(response => response.json())
        .then(json => {
            //Températures
            document.getElementById("today-temp").textContent = json.fcst_day_0.tmax + " °C"
            document.getElementById("tomorrow-temp").textContent = json.fcst_day_1.tmax + " °C"
            document.getElementById("day-after-tomorrow-temp").textContent = json.fcst_day_2.tmax + " °C"

            //Icônes météo
            document.getElementById("today-icon").src = json.fcst_day_0.icon_big
            document.getElementById("tomorrow-icon").src = json.fcst_day_1.icon_big
            document.getElementById("day-after-tomorrow-icon").src = json.fcst_day_2.icon_big

            //Petites conditions meteo
            document.getElementById("today-description").textContent = json.fcst_day_0.condition
            document.getElementById("tomorrow-description").textContent = json.fcst_day_1.condition
            document.getElementById("day-after-tomorrow-description").textContent = json.fcst_day_2.condition

            //Date
            document.getElementById("today-date").textContent = json.fcst_day_0.date
            document.getElementById("tomorrow-date").textContent = json.fcst_day_1.date
            document.getElementById("day-after-tomorrow-date").textContent = json.fcst_day_2.date
        })

    console.log(this.value)
})