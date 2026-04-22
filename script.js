const navbar = document.getElementsByClassName("navbar")[0]
const buttn = document.getElementById("sideI")
const close = document.getElementById("close")


buttn.addEventListener("click", function(){
navbar.style.left = "0px";
buttn.style.display = "none";
close.style.display = "inline-block";
})
close.addEventListener("click", function(){
navbar.style.left = "-1000px";
buttn.style.display = "inline-block";
close.style.display = "none";

})


