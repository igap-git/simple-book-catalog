import{ generateBookElementImg} from "../utils/helpers.js"
import{ generateBookElementText} from "../utils/helpers.js"
import { handleRemoveFromFavoriteList } from "../favorites/favorites.js";

function renderFavoriteBook(book){
   const item = document.createElement("div");              //render favorite book based on data in local storage
    item.className = "favourite-book-item";

    generateBookElementImg("img","favorite-book-cover",item, book.cover || "/assets/book.svg");

    const favouriteBookDetails = document.createElement("div");
    favouriteBookDetails.className= "favorite-book-details";  

    generateBookElementText("p","favorite-book-title",favouriteBookDetails,book.title ?? "Unknown");
    generateBookElementText("p","favorite-book-author",favouriteBookDetails,book.authorName ?? "Unknown");
    generateBookElementText("p","favorite-book-publish-year",favouriteBookDetails,book.firstPublishYear ?? "Unknown");

    item.appendChild(favouriteBookDetails);

    const removeFromFavoriteButton = document.createElement("button");
    removeFromFavoriteButton.className = "remove-from-favorites-button"; 
    removeFromFavoriteButton.title = "Remove from favorites";
    
    generateBookElementImg("img","favorite-book-heart",removeFromFavoriteButton,"/assets/heart.svg");

      removeFromFavoriteButton.addEventListener("click", () => { //handle removing from favorites lst
        handleRemoveFromFavoriteList(book)
      });

    item.appendChild(removeFromFavoriteButton);

    return item;
}

export{renderFavoriteBook}