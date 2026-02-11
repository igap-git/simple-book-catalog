import './style.css';
import { initTheme } from './theme/theme';
import  debounce  from './utils/debounce.js';
import { renderStartPageContent } from './api/booksApi.js';
import { renderFavoritesBooksSection } from './favorites/favorites.js';
import { fetchAndRenderMainContent } from './api/booksApi.js';

const authorFilterButton = document.getElementById("author-filter-button"); //refers to the author filter button

let isAuthorFilterActive = false; //variable to track does author filter is on

authorFilterButton.addEventListener("click", () => { //event listener for author filter button
  isAuthorFilterActive = !isAuthorFilterActive;
  authorFilterButton.classList.toggle("active", isAuthorFilterActive);
  fetchAndRenderMainContent(input.value.trim(), isAuthorFilterActive) //fetch and render content after clicking the button base on current input in search field 
});

initTheme() //initialize theme of the website
renderStartPageContent(isAuthorFilterActive); //renders start page with a random category

const input = document.getElementById("search-field"); //refers to the input search field  

const processChange = debounce(handleChangeInSearchField, 500);  
input.addEventListener("keyup", processChange);       //waits till user stop typing to trigger debounce search

document.getElementById("search-form").addEventListener("submit", (e) => { //waits for user to send request using a submmit button
  e.preventDefault();
  fetchAndRenderMainContent(input.value.trim(),isAuthorFilterActive);
});

renderFavoritesBooksSection(); //render favorites books section

function handleChangeInSearchField(e){    //handles change in the search field
  const query = e.target.value.trim();   
  if (query.length < 3) return;         //does not sends a search request only if the input has less than 3 characters
  fetchAndRenderMainContent(query,isAuthorFilterActive);
}

