// class phone {
//     constructor(brand, model) {
//         this.brand = brand;
//         this.model = model;
//     }
//     showInfo() {
//         console.log(`Brand ${this.brand} and Model ${this.model}`);
//     }
// } 
// const tel = new phone("SAMSUNG", "A57 5G");
// tel.showInfo();



// class animal {
//     constructor(name, sound) {
//         this.name = name;
//         this.sound = sound;
//     }

//     makeSound() {
//         console.log(`${this.name} is yawning, and sounds like ${this.sound}`);
//     }
// }
// class Cat extends animal{
//     constructor(name, sound) {
//         super(name, sound)
//     }
//     meow() {
//         console.log(`${this.name} is talking to it's parents, and sound like ${this.sound}`);
//     }
// }
// const cat = new Cat("Cat", "meow");
// cat.makeSound();
// cat.meow();

// console.log(cat);



// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email;
//     }
//     greet() {
//         console.log(`Hello ${this.name}, your email addres ${this.email} right?`);
//     }
// }
// const user = new User("Alisher", "alisherqobilov217@gmail.com");
// user.greet();
// console.log(user);


// class Wallet {
//     #money = 0;
//     constructor(money) {
//         if (money > 0) {
//             this.#money = money;
//         }else{
//             throw new Error("0dan kichik son kiritilmasin!");   
//         }
//     }
//     getMoney() {
//         return this.#money;
//     }
//     addMoney(amount) {
//         if (amount > 0) {
//             this.#money += amount;
//         }
//     }
// }

// const wallet = new Wallet(5000000);
// console.log(wallet.getMoney());

// wallet.addMoney(1283927);
// console.log(wallet.getMoney());



class Vehicle {
    constructor(brandb, year) {
        this.brandb = brandb;
        this.year = year;
    }
    showInfo() {
        console.log(`Brand name: ${this.brandb}, founded in ${this.year}.`);
    }
}
class Car extends Vehicle{
    constructor(brandb, year, doors) {
        super(brandb, year);
        this.doors = doors;
    }
}
class Motorcycle extends Vehicle {
    constructor(brandb, year) {
        super(brandb, year);
    }
    helmetRequired() {
        console.log("Helmet is required!");
    }
}
const vehicle = new Vehicle("Cadillac", 2025);
const car = new Car("Porsche", 2014, 2);
const motorcycle = new Motorcycle("Ducati", 2022);

// Method calls
vehicle.showInfo();
console.log(vehicle);


car.showInfo();
console.log("Doors:", car.doors);

motorcycle.showInfo();
motorcycle.helmetRequired();