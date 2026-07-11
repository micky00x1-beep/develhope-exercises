const button = document.querySelector(".btn");

const input = document.querySelector(".firstname");

const span = document.querySelector(".title-name");

const savedName = localStorage.getItem("name");

if (savedName) {
  span.innerText = savedName;
}

button.addEventListener("click", function () {
  span.innerText = input.value;

  localStorage.setItem("name", input.value);
});
