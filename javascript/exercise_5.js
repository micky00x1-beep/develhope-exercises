const books = [
    { titolo: "1984", autore: "George Orwell", anno: 1949, genere: "Science Fiction" },
    { titolo: "Il Signore degli Anelli", autore: "J.R.R. Tolkien", anno: 1954, genere: "Fantasy" },
    { titolo: "Harry Potter", autore: "J.K. Rowling", anno: 2001, genere: "Fantasy" },
    { titolo: "Dune", autore: "Frank Herbert", anno: 1965, genere: "Science Fiction" }
];

function getBooks(books) {
    let result = [];

    for (let i = 0; i < books.length; i++) {
        let book = books[i];

        let string = book.titolo + " di " + book.autore;

        if (book.anno > 2000) {
            string += " - Moderno";
        }

        if (book.genere === "Science Fiction") {
            string += " - SciFi";
        }

        result.push(string);
    }

    return result;
}

console.log(getBooks(books));