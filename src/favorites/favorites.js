import { generateMessage } from "../utils/helpers";
import { renderFavoriteBook } from "../components/favoritebook";

export const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavoritesBooksSection(){ //renders favorites books section
  const favoriteContent = document.querySelector(".favorite-list-content");

  const favoriteSubtitle= document.querySelector("#subtitle-favorite"); 
  favoriteSubtitle.textContent = generateSubtitleContent();   //creates a proper subtitile 
 
  if(favorites.length === 0){   //if local storage is empty shows equivalent message
    generateMessage("No favorite books yet.",favoriteContent)
    return;
  }

  favoriteContent.innerHTML ="";
  favorites.forEach(book =>{   // for each book in local storage creates "favorite book" element and adds to favorite section
    let renderedFavoriteBook=renderFavoriteBook(book);
    favoriteContent.appendChild(renderedFavoriteBook);
  });
}

function generateSubtitleContent(){
  let subtitleContent;
  let favoriteListLength = favorites.length;

    if(favoriteListLength===1){
        subtitleContent= favorites.length + " book saved";
    }else{
        subtitleContent = favorites.length + " books saved";
    }

  return subtitleContent;
}

function handleRemoveFromFavoriteList(bookToRemove){
  
      const index = favorites.findIndex(fav => fav.key === bookToRemove.key);

      if (index === -1) return;

      favorites.splice(index, 1);
      localStorage.setItem("favorites", JSON.stringify(favorites));

      renderFavoritesBooksSection();

//check if any book of currently rendered is the one removed from favorites
      document.querySelector(".result-content").querySelectorAll(".book-item").forEach(item => { 
        const key = item.dataset.key;

        if(bookToRemove.key===key){ 
          const heartBtn = item.querySelector(".heart-btn");
          heartBtn.classList.remove("active");
        }
    
      });
}

export{handleRemoveFromFavoriteList, generateSubtitleContent, renderFavoritesBooksSection}