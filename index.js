var randomnumber1 = Math.floor(Math.random()*6)+1;
var randomimage1 = "dice"+randomnumber1+".png";
var randomImageSource = "images/"+randomimage1;
var image1 = document.querySelector("imag")[0];
image1.setAttribute("src",randomImageSource);

var randomnumber2 = Math.floor(Math.random()*6)+1;
var randomimage2 = "dice"+randomnumber2+".png";
var randomImageSource = "images/"+randomimage2;
var image2 = document.querySelector("imag")[1];
image2.setAttribute("src",randomImageSource);
