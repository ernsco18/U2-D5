const navBar = document.querySelector("header");
const getStarted = document.querySelector("#get-started-btn");

const defaultColors = () => {
  navBar.style.backgroundColor = " #ffc017";
  getStarted.style.backgroundColor = "black";
  getStarted.style.borderColor = "black";
};

const scroll = () => {
  navBar.style.backgroundColor = "white";
  getStarted.style.backgroundColor = "green";
  getStarted.style.borderColor = "green";
  if (window.scrollY < 500) {
    defaultColors();
  }
};

window.onscroll = scroll;
window.addEventListener("load", () => {
  defaultColors;
});
