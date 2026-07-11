const cars = [
    { brand: "Mercedes", model: "G class", year: 2025 },
    { brand: "Audi", model: "Q8", year: 2024 },
    { brand: "BMW", model: "X8", year: 2021 }
];

function getCars(cars) {
    let result = [];

    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];

        let string = car.brand + " " + car.model;

        result.push(string);
    }

    return result;
}

console.log(getCars(cars));

