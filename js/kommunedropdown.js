console.log("jeg er i kommunedropdown");

const urlKommune = "https://api.dataforsyningen.dk/kommuner";
const ddKommuner = document.getElementById("ddKommuner");

function fetchAnyUrl(url) {
    console.log("inside fetch url=" + url)
    return  fetch(url).then(response => response.json());
}

function createATag(event) {
    const kommuneNavn = ddKommuner.value;
    console.log(kommuneNavn);
    const komm = kommuneMap.get(kommuneNavn);
    console.log(komm);
}

function createOptionTag(kommune) {
    console.log(kommune.navn);
    const el = document.createElement("option")
    el.textContent = kommune.navn;
    el.kommune = kommune;
    ddKommuner.appendChild(el)
}

const kommuneMap = new Map();

function fillKommuneMap(kommuneArray) {
    kommuneArray.forEach(kommune => kommuneMap.set(kommune.navn, kommune));
}

async function actionFetch() {
    const kommuner = await fetchAnyUrl(urlKommune);
    kommuner.sort((a,b) => a.navn > b.navn ? 1 : -1);
    ddKommuner.innerHTML = "";
    fillKommuneMap(kommuner);
    kommuner.forEach(createOptionTag);
    console.log(kommuner.length);
    console.log(kommuner)
}

pbFetchKommuner = document.getElementById("pbFetchKommuner")
pbFetchKommuner.addEventListener('click', actionFetch)
ddKommuner.addEventListener('change', createATag)
