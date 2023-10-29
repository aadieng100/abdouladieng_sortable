const creationElements = (parent, element, tag) => {
  element = document.createElement(tag);
  parent.appendChild(element);
  return element;
};

let container = creationElements(document.body, "container", "div");
container.classList.add("container");

let header = creationElements(container, "header", "header");
header.classList.add("header");
let table = creationElements(container, "table", "table");
table.classList.add("table");

let div_select = creationElements(header, "div_select", "div");
div_select.classList.add("div_select");
let label = creationElements(div_select, "label", "label");
label.innerText = "Select by: ";
let select = creationElements(div_select, "select", "select");

let input = creationElements(header, "input", "input");
input.setAttribute("type", "text");
input.setAttribute("placeholder", "Search...");
input.setAttribute("aria-label", "Search");

let div_pagination = creationElements(header, "div_pagination", "div");
div_pagination.classList.add("div_pagination");
div_pagination.innerHTML = ` <button class="previous"><svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 320 512"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg></button>
<p>Page <span class="min"></span> <-> <span class="max"></span></p>
<button class="next"><svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 320 512"><path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg></button>`;

let selectTable = ["10", "20", "50", "100", "all result"];
selectTable.forEach((element) => {
  let option = creationElements(select, "option", "option");
  if (element === "20") {
    option.selected = "selected";
  }
  option.value = element;
  option.textContent = element;
});

const tableHeaders = [
  "Icon",
  "Name",
  "Full Name",
  "Powerstats",
  "Race",
  "Gender",
  "Height",
  "Weight",
  "Place Of Birth",
  "Alignment",
];

const tableHeadersCreation = (table) => {
  let thead = creationElements(table, "thead", "thead");
  let tr = creationElements(thead, "tr", "tr");
  tableHeaders.forEach((element) => {
    let th = creationElements(tr, "th", "th");
    th.classList.add(element.split(" ").join("_").toLowerCase() + "_thead");
    th.innerText = element;
  });
};

export const creationTable = (heroes) => {
  tableHeadersCreation(table);
  let tbody = creationElements(table, "tbody", "tbody");
  heroes.forEach((hero) => {
    tbody.innerHTML += `<tr>
        <td><img src="${hero.images?.xs}" alt="${hero.name}"></td>
        <td>${hero.name}</td>
        <td>${hero.biography?.fullName}</td>
        <td>🧠: ${hero.powerstats?.intelligence} 💪: ${hero.powerstats?.strength} ⚡: ${hero.powerstats?.speed} 🕥: ${hero.powerstats?.durability} 🔥: ${hero.powerstats?.power} 🗡️: ${hero.powerstats?.combat}</td>
        <td>${hero.appearance?.race}</td>
        <td>${hero.appearance?.gender}</td>
        <td>${hero.appearance?.height[0]}</td>
        <td>${hero.appearance?.weight[0]}</td>
        <td>${hero.biography?.placeOfBirth}</td>
        <td>${hero.biography?.alignment}</td>
    </tr>`;
  });
};

function chunk(array, size) {
  let result = [];
  for (let index = 0; index < array.length; index++) {
    result.push(array.slice(index, index + size));
    index += size - 1;
  }
  return result;
}

export function updateListHeroes(heroes, n = 20, currentPage = 1) {
  let tabHeroes = chunk(heroes, n);
  creationTable(tabHeroes[currentPage - 1]);
}

export const displayHeroes = (heroes) => {
  updateListHeroes(heroes);
  //********************* SEARCH *********************
  document.querySelector("input").addEventListener("input", () => {
    table.innerHTML = "";
    let superheroes = heroes.filter((hero) =>
      hero.name.toLowerCase().includes(input.value.toLowerCase())
    );
    updateListHeroes(superheroes);
  });

  //********************* SELECT *********************
  let getSelected = document.querySelector("select");
  getSelected.addEventListener("change", () => {
    table.innerHTML = "";
    if (getSelected.value === "all result") {
      creationTable(heroes);
    } else {
      updateListHeroes(heroes, parseInt(getSelected.value));
    }
  });
  //********************* PAGINATION *********************
  let pagination = document.querySelector(".div_pagination");
  pagination.addEventListener("click", () => {
    table.innerHTML = "";
    let min = document.querySelector(".min");
    let max = document.querySelector(".max");
    let previous = document.querySelector(".previous");
    let next = document.querySelector(".next");
    previous.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        min.innerText = currentPage;
        max.innerText = currentPage;
        updateListHeroes(heroes, parseInt(getSelected.value), currentPage);
      }
    });
    next.addEventListener("click", () => {
      if (currentPage < tabHeroes.length) {
        currentPage++;
        min.innerText = currentPage;
        max.innerText = currentPage;
        updateListHeroes(heroes, parseInt(getSelected.value), currentPage);
      }
    });
  });
};
