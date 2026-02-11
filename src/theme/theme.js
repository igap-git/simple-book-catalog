function initTheme(){

const changeColorTheme = document.getElementById("switch-color-theme-button"); //refers to theme switch button
const body = document.body; //refers to body element to apply theme classes

const savedTheme = localStorage.getItem("theme"); //restore the saved theme from localStorage

    if(savedTheme === "dark"){
        body.classList.add("dark-theme");
    }

    changeColorTheme.addEventListener("click", () => { //switch theme on button click and save user selection in local storage
        body.classList.toggle("dark-theme");

        const currentTheme = body.classList.contains("dark-theme") ? "dark" : "light";
        localStorage.setItem("theme", currentTheme)
    });
}

export{initTheme}