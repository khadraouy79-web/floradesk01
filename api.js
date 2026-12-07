export async function fetchFloraDesk() {
  try {
    const response = await fetch(
      "./Data/plantes.json"
    );

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    console.log(data)
    return data;

  } catch (error) {
    const container = document.getElementById("cardsContainer");

    container.textContent =
      "Impossible de charger les plants. Veuillez réessayer.";

    container.classList.add("text-red-500", "text-center");

    console.error(error);
    return null;
  }
 
}
fetchFloraDesk()
 





async function fetchWhiter(city) {

    document.getElementById('loading').textContent =
        "Chargement météo...";


    const api1 = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`;

    const response1 = await fetch(api1);

    if (!response1.ok) {
        throw new Error("Erreur chargement des villes");
    }

    const data1 = await response1.json();

    let modon = data1.results[0];

    let latitude = modon.latitude;
    let longitude = modon.longitude;


    const api2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&forecast_days=7&timezone=auto`;

    const response2 = await fetch(api2);

    if (!response2.ok) {
        throw new Error("Erreur chargement météo");
    }

    const data2 = await response2.json();



    
    let altitude = modon.elevation;
    let temperature = data2.current.temperature_2m;
    let humidity = data2.current.relative_humidity_2m;
    let vent = data2.current.wind_speed_10m;
    document.getElementById('ville').textContent = modon.name;

    document.getElementById('altitude').textContent = altitude + " m";

    document.getElementById('temperature').textContent = temperature + " °C";

    document.getElementById('humidity').textContent = humidity + " %";

    document.getElementById('vent').textContent = vent + " km/h";

    document.getElementById("loading").textContent = "";

    console.log(modon);
    console.log(altitude);
    console.log(temperature);
    console.log(humidity);
    console.log(vent);

}


const city = document.getElementById("villeSearsh");

function afficherMeteo(nomVille) {
  fetchWhiter(nomVille).catch(error => {
    document.getElementById("loading").textContent = error.message;
  });
}

city.addEventListener("change", () => {
  const nomVille = city.value.trim();

  if (nomVille !== "") {
    afficherMeteo(nomVille);
  }
});

city.value = "Safi";
afficherMeteo(city.value);

city.addEventListener('change', (e) => {

    const nomVille = e.target.value.trim();

    if (nomVille !== "") {
        datameteo(nomVille);
    }

});




const deleteData = async()=>{
    try{
        const res = await fetch("/Data/plantes.json",{
            method:"DELETE"
        })

        if(!res.ok){
            throw new Error("data was not deleted")
        }
        const data = await res.json()
        console.log("data was deleted")
    }catch(err){
        console.log(err)
    }

}










