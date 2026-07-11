const students = [
{ id: 1, name: "Luca", surname: "Rossi", age: 20, hobby: 'gamer'},
{ id: 2, name: "Mario", surname: "Bianchi", age: 24, hobby: 'sportsman'},
{ id: 3, name: "Giovanna", surname: "Brambilla", age: 26, hobby: 'gamer'},
{ id: 4, name: "Carmelo", surname: "Verdi", age: 18, hobby: 'photographer'},
];

function processStudents(students) {

    let youngest = students[0];
    let longestSurname = students[0];

    students.forEach(student => {
        console.log(student.name);

        if (student.hobby === "gamer") {
            console.log("Life Is a Game, Play to Win!");
        } else if (student.hobby === "sportsman") {
            console.log("Never give up!");
        } else if (student.hobby === "photographer") {
            console.log("A picture is worth a thousand words!");
        }

        // più giovane
        if (student.age < youngest.age) {
            youngest = student;
        }

        // cognome più lungo
        if (student.surname.length > longestSurname.surname.length) {
            longestSurname = student;
        }
    });

    console.log("Il più giovane è", youngest.name);
    console.log("Il cognome più lungo è", longestSurname.surname);
}

processStudents(students);