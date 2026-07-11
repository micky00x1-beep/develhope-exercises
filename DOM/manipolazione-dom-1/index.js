function addProduct() {

  const input = document.querySelector("input");

  const ul = document.querySelector("ul");

  const li = document.createElement("li");

  li.innerHTML = `
    <input type="checkbox" />
    ${input.value}
  `;

  ul.appendChild(li);

  input.value = "";

}