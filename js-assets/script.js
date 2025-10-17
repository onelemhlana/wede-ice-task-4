
const favoriteSport = "Soccer";

document.getElementById("showSportBtn").addEventListener("click", function() {
    document.getElementById("favoriteSport").textContent = `My favorite sport is ${favoriteSport}!`;
});
