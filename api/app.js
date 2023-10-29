import { displayHeroes } from "./utils.js";

//********************* LOAD DATA *********************

const loadData = (heroes) => {
  displayHeroes(heroes);
};
/********************* FETCH **********************/
// Request the file fetch, it will download it in your browser cache
fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json()) // parse the response from JSON
  .then((res) => {
    loadData(res);
  }); // .then will call the function with the JSON value
