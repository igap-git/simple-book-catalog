import { generateBookElementImg } from "../utils/helpers";
import { renderFavoritesBooksSection } from "../favorites/favorites";
import { generateBookElementText } from "../utils/helpers";
import { favorites } from "../favorites/favorites";

function renderBook(book){

  const item = document.createElement("div");
    item.className = "book-item";
    item.dataset.key = book.key;

    generateBookElementImg("img","book-cover",item,book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` //url for book cover image
      : "/assets/book.svg")

    const addToFavoriteButton = document.createElement("button"); //create "add to favorite button" for the book
    addToFavoriteButton.className = "heart-btn";
    addToFavoriteButton.title = "Add to favorites";

    const heartImg= document.createElement("img");
    heartImg.src = "/assets/heart.svg";


    const isFavorite = favorites.some(function (fav){ //check if this book is already in favorites list
      return fav.key === book.key;
    });

    if(isFavorite){ //if book is in favorites, make button active
      addToFavoriteButton.classList.add("active");
    }

    addToFavoriteButton.appendChild(heartImg);
    item.appendChild(addToFavoriteButton);

    addToFavoriteButton.addEventListener("click", () => { //handle "add to favorite button" click
      addToFavoriteButton.classList.add("active"); 

        const bookData ={ // creating the book data to store in favorites
          key:book.key,
          title: book.title ?? "Unknown",
          authorName: book.author_name ? book.author_name.join(", ") : "Unknown",
          firstPublishYear: book.first_publish_year ?? "Unknown",
          cover: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : "assets/book.svg"    
        };

        let existingIndex = favorites.findIndex(function (fav) { //check if the book is already in favorites
        return fav.key === book.key;
      });

        if (existingIndex === -1){ //if not i favorites then add it
          favorites.push(bookData);
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
        renderFavoritesBooksSection(); //rerender favorites section
      });

    generateBookElementText("h3","book-title",item, book.title ?? "Uknown");
    generateBookElementText("p","book-details",item, book.author_name ? book.author_name.join(", ") : "","Unknown");  
    generateBookElementText("p","book-details",item, book.first_publish_year ?? "Unknown");

    return item;
}
export{renderBook};