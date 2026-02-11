import { renderBook } from '../components/book';
import { generateMessage } from '../utils/helpers';


async function fetchAndRenderMainContent(query,  isAuthorFilterActive) {     //handles search request and renders result content
  const resultContent = document.querySelector(".result-content");

  if (!query) {
    generateMessage("Fill the search field.",resultContent);
    return; 
  }

  generateMessage("Loading...",resultContent);  //display a loading message while fetching data

  try{
    let  URL = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;
    const response = await fetch(URL);   //sends API request 

    if(!response.ok) throw new Error("Network error.");

    const data = await response.json();  //converts JSON response to JS object
    
    if(data.docs.length === 0){       // if server sends no data it needs to show a proper message
      generateMessage("Nothing found, sorry...",resultContent)
      return;
    }

    resultContent.innerHTML = "";
   
    data.docs.forEach(book => {     //creates book item for each book in repsonse
      let renderedBook =renderBook(book);

      //if author filter is active and author name does not contains characters in query then does not add this book in the result content
        if(isAuthorFilterActive && !book.author_name?.some(author => author.toLowerCase().includes(query.toLowerCase()))){
            return;
        }else{ 
          resultContent.appendChild(renderedBook);
        }
      });
      
       if(resultContent.children.length===0){
        generateMessage("Nothing found, sorry...",resultContent)
      }

  }catch(error){
    generateMessage("Error while fetching data.", resultContent)
    console.error(error)
  }
}

function renderStartPageContent(isAuthorFilterActive){
  fetchAndRenderMainContent(selectRandomCategory(),isAuthorFilterActive);
}

function selectRandomCategory(){  //returns a random category for the start page 
  const categories =['fiction','history','poetry','crime','biography',
    'philosophy','science','fantasy','romance','thriller']

  const index = Math.floor(Math.random() * categories.length);
  return categories[index];
}

export {fetchAndRenderMainContent, renderStartPageContent, selectRandomCategory}