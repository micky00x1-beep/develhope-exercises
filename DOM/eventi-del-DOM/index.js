const button = document.querySelector(".btn");

const body = document.querySelector("body");

button.addEventListener("click", function () {
  body.classList.add("theme");
});
