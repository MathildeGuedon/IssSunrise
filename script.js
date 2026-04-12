let lat;
let long;
let map;
let aujourdhui = new Date().getDate();
let hier = new Date().getDate() - 1;
let cyclicite = "nuit";
let cyclicitePrecedente;
let nbSunrise = 0;
let nbSunset = 0;
let precedenteLong;
let firstCallApi = true;
let errorApi = document.createElement("p");

window.onload = init();

function init() {
    map = L.map('map').setView([48.083328, -1.68333], 3);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    recupererCoordonnees();

    let intervalleISS = setInterval(recupererCoordonnees, 10000);
}



//création de l'icone ISS
let stationIcon = L.icon({
    iconUrl: "image/iss-vaisseau-spatial-realiste-serti-station-spatiale-navette-satellite-fusee.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

//création de l'icone Jour
let dawnIcon = L.icon({
    iconUrl: "image/soleil-icones-meteo.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

//création de l'icone Nuit
let moonIcon = L.icon({
    iconUrl: "image/lune-icones-meteo.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

let issMarker = L.marker([50, 50], { icon: stationIcon }).addTo(map)
    .bindPopup("🛰️ Station Spatiale Internationale");

let pathLine = L.polyline([], { color: 'black', weight: 1 }).addTo(map);



async function recupererCoordonnees() {
    try {
        errorApi.innerText = "";
        //l'utilisation d'un proxy permettant de relier la requête vers une API en HTTP au site en HTTPS est nécessaire pour éviter une erreur de "mixed content" 
        // const responseApi = await fetch("https://corsproxy.io/?" + encodeURIComponent("http://api.open-notify.org/iss-now.json"))
        const responseApi = await fetch("http://api.open-notify.org/iss-now.json")
        const data = await responseApi.json();
        lat = data.iss_position.latitude;
        long = data.iss_position.longitude;
        document.getElementById("coorLat").innerText = lat;
        document.getElementById("coorLong").innerText = long;

        //détection du saut antiméridien : passage de -180 à 180° de longitude ou vice-versa
        if (typeof precedenteLong === 'undefined') {
            precedenteLong = 0;
        }
        //marge d'erreur de 50° en cas de difficultés à joindre l'API
        if (Math.abs(long - precedenteLong) > 50) {
            pathLine = L.polyline([], { color: 'black', weight: 1 }).addTo(map);
        }
        precedenteLong = long;

        map.flyTo([lat, long]);
        issMarker.setLatLng([lat, long]); //déplacement de l'icone ISS
        pathLine.addLatLng([lat, long]);
        //vérification jour/nuit
        const responseSunrise = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${long}&formatted=0`)
        const dataSunrise = await responseSunrise.json();
        if (dataSunrise.status === "OK") {
            let sunrise = new Date(dataSunrise.results.sunrise).getTime();
            let sunset = new Date(dataSunrise.results.sunset).getTime();
            let twilight_sunrise = new Date(dataSunrise.results.civil_twilight_begin).getTime();
            let twilight_sunset = new Date(dataSunrise.results.civil_twilight_end).getTime();
            let instant = Date.now();
            cyclicitePrecedente = cyclicite;
            if (instant > twilight_sunrise && instant < sunrise) {
                cyclicite = "aube";
                document.getElementById("iconeCyclicite").innerText = "☾☀︎";
            } else if (instant > sunrise && instant < sunset) {
                cyclicite = "jour";
                document.getElementById("iconeCyclicite").innerText = "🔆";
                //repérage et calcul d'un lever de soleil
                if (cyclicitePrecedente === "aube" || cyclicitePrecedente === "nuit") {
                    //image nasa : https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/77000/77085/marble_east_vir_2012023_lrg.jpg
                    document.querySelector("body").style.backgroundImage = 'url("image/planete_terre_espace_vue_jour_mini.jpg")'
                    if (!firstCallApi) {
                        nbSunrise++;
                        document.getElementById("nbSunrise").innerHTML = nbSunrise;
                        let sunriseMarker = L.marker([lat, long], { icon: dawnIcon }).addTo(map)
                            .bindPopup(`☾☀︎ Aurore ${nbSunrise}`);
                    }
                }
            } else if (instant > sunset && instant < twilight_sunset) {
                cyclicite = "crepuscule";
                document.getElementById("iconeCyclicite").innerText = "☾☀︎";
            } else {
                cyclicite = "nuit";
                document.getElementById("iconeCyclicite").innerText = "🌙";
                if (cyclicitePrecedente === "crepuscule" || cyclicitePrecedente === "jour") {
                    //image nasa : https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/90000/90008/europe_vir_2016_lrg.png
                    document.querySelector("body").style.backgroundImage = 'url("image/planete_terre_espace_europe_vue_nuit_eclairage_2016_mini.jpg")'
                    //repérage et calcul d'un coucher de soleil
                    if (!firstCallApi) {
                        nbSunset++;
                        let sunsetMarker = L.marker([lat, long], { icon: moonIcon }).addTo(map)
                            .bindPopup(`☾☀︎ Crépuscule ${nbSunset}`);
                    }
                }
            }
            firstCallApi = false;
        }
    } catch (e) {
        errorApi.innerText = "récupération des données en cours"
        document.getElementById("position").append(errorApi);
    }
}




