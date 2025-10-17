function displayFavoriteSport() {
    const favoriteSport = prompt("What is your favorite sport?");
    if (favoriteSport) {
        alert("Your favorite sport is: " + favoriteSport);
    }
}

document.getElementById("sportButton").addEventListener("click", displayFavoriteSport);