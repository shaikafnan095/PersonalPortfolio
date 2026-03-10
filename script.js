let nav_button = document.getElementById("navbar-toggler");
let nav_menu = document.getElementById("navbar-toggler-menu");
let status_ = true;
nav_button.addEventListener("click", function () {
  if (status_) {
    nav_button.style = 'background-image : url("assests/icons8-close-144.png")';
    nav_menu.style = "transform:translatex(0)";
    status_ = false;
  } else {
    nav_button.style = 'background-image : url("assests/icons8-menu-150.png")';
    nav_menu.style = "transform:translatex(100%)";
    status_ = true;
  }
});

let gray_button = document.getElementById("gray-scale-btn");
let gray_box = document.getElementsByClassName("desgin-block");
let status__ = true;
gray_button.addEventListener("click", function () {
  if (status__) {
    this.style = "filter:grayscale(1)";
    for (let i = 0; i < 6; i++) {
      gray_box[i].style = "filter:grayscale(0)";
    }
    status__ = false;
  } else {
    this.style = "filter:grayscale(0)";
    for (let i = 0; i < 6; i++) {
      gray_box[i].style = "filter:grayscale(1)";
    }
    status__ = true;
  }
});
