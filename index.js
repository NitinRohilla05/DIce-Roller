var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomImageSource1 = "images/dice" + randomNumber1 + ".png";
var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var randomImageSource2 = "images/dice" + randomNumber2 + ".png";
var images = document.querySelectorAll("img");

if (images.length >= 2) {
    images[0].setAttribute("src", randomImageSource1);
    images[1].setAttribute("src", randomImageSource2);
}
