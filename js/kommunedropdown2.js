console.log("jeg er i kommunedropdown2")

const urlKommune = "https://api.dataforsyningen.dk/kommuner";
const ddKommuner = document.getElementById("ddKommuner");
const divTag = document.getElementById("atags");
const inpKode = document.getElementById("inpKode");
const pbSetKode = document.getElementById("pbSetKode");

function fetchAnyUrl(any) {
    return fetch(any).then(response => response.json());
}

function createOptionTag(kommune) {
    console.log(kommune.navn);
    const optionElement = document.createElement("option");
    optionElement.textContent = kommune.navn;
    ddKommuner.appendChild(optionElement);
    optionElement.value = kommune.kode; //value har den dårlige sideeffekt den kun tager stringe
    optionElement.kommune = kommune; //sætter objekt på option tag
}

const kommuneMap = new Map();

function fillKommuneMap(kommuneArray) {
    kommuneArray.forEach(kommune => kommuneMap.set(kommune.kode, kommune));
}

async function actionFetch() {
    const kommuner = await fetchAnyUrl(urlKommune);
    fillKommuneMap(kommuner);
    kommuner.sort((a,b) => a.navn > b.navn ? 1 : -1);
    console.log("kommuneMap")
    console.log(kommuneMap);
    ddKommuner.innerHTML = "";
    kommuner.forEach(createOptionTag);
}

function createATag(kommune) {
    console.log(kommune);
    if (kommune.isTaken) return;
    const aElement = document.createElement("a");
    aElement.innerText = kommune.navn;
    aElement.setAttribute("href", kommune.href);
    divTag.appendChild(aElement);
    const brTag = document.createElement("br");
    divTag.appendChild(brTag);
    kommune.isTaken = true;
}

function selectKommune(ev) {
    const kode = ddKommuner.value;
    console.log(kode);
    kommune = kommuneMap.get(kode);
    createATag(kommune)
}

function setDropdown() {
    const kode = inpKode.value;
    console.log(kode);
    ddKommuner.value = kode;
}

pbFetchKommuner = document.getElementById("pbFetchKommuner")
pbFetchKommuner.addEventListener('click', actionFetch)
ddKommuner.addEventListener('change', selectKommune)
pbSetKommune = document.addEventListener('click', setDropdown);

