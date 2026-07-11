function Smartphone(brand, name, price) {
  this.brand = brand;
  this.name = name;
  this.price = price;
}

let phone1 = new Smartphone("Apple", "iPhone 13", 1300);
let phone2 = new Smartphone("Samsung", "Galaxy S21", 900);

console.log(phone1);
console.log(phone2);