let searchInputEl = document.getElementById("searchInput");
let resultCountriesEl = document.getElementById("resultCountries");
let spinnerEl = document.getElementById("spinner");

let countriesList = [];
let searchInputValue = "";

function createAndAppendCountry(country) {
  let { flag, name, population } = country;

  let countryCardContainerEl = document.createElement("div");
  countryCardContainerEl.classList.add("col-12", "col-md-5", "country-card", "d-flex", "flex-row", "p-3", "mr-auto", "ml-auto", "mt-3", "mb-3", "bg-light", "rounded");

  let flagEl = document.createElement("img");
  flagEl.src = flag;
  flagEl.classList.add("country-flag", "mr-3");
  flagEl.style.width = "80px";
  flagEl.style.height = "50px";
  countryCardContainerEl.appendChild(flagEl);

  let infoContainerEl = document.createElement("div");
  infoContainerEl.classList.add("d-flex", "flex-column", "justify-content-center");

  let nameEl = document.createElement("h1");
  nameEl.textContent = name;
  nameEl.classList.add("country-name");
  nameEl.style.fontSize = "18px";
  nameEl.style.fontWeight = "bold";
  infoContainerEl.appendChild(nameEl);

  let populationEl = document.createElement("p");
  populationEl.textContent = "Population: " + population;
  populationEl.classList.add("country-population");
  populationEl.style.margin = "0";
  infoContainerEl.appendChild(populationEl);

  countryCardContainerEl.appendChild(infoContainerEl);

  resultCountriesEl.appendChild(countryCardContainerEl);
}

function displaySearchResults() {
  resultCountriesEl.textContent = "";
  for (let country of countriesList) {
    let countryName = country.name.toLowerCase();
    if (countryName.includes(searchInputValue.toLowerCase())) {
      createAndAppendCountry(country);
    }
  }
}

function getCountriesData() {
  let url = "https://apis.ccbp.in/countries-data";

  spinnerEl.classList.remove("d-none");

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(jsonData) {
      spinnerEl.classList.add("d-none");
      
      countriesList = jsonData;
      displaySearchResults();
    })
    .catch(function(error) {
      spinnerEl.classList.add("d-none");
      console.log(error);
    });
}

getCountriesData();
searchInputEl.addEventListener("input", function(event) {
  searchInputValue = event.target.value;
  displaySearchResults();
});