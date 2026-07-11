const title = document.querySelector(".card-title");

const image = document.querySelector(".card-image");

fetch("https://ringsdb.com/api/public/cards/")
  .then((response) => response.json())
  .then((data) => {
    title.innerText = data[0].name;

    image.src = "https://ringsdb.com/" + data[0].imagesrc;
  });
