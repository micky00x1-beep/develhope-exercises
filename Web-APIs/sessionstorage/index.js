const button = document.querySelector(".btn");

const input = document.querySelector(".firstname");

const span = document.querySelector(".title-name");

const savedName = sessionStorage.getItem("name");

if (savedName) {
  span.innerText = savedName;
}

button.addEventListener("click", function () {
  span.innerText = input.value;

  sessionStorage.setItem("name", input.value);
});
