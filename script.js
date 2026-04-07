let btn = document.getElementById("toggleBtn");
let img = document.getElementById("targetImage");

btn.addEventListener("click", function() {
    if (img.style.display === "none") {
        img.style.display = "block";
    } else {
        img.style.display = "none";
    }
});
