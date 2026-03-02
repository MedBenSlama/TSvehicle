// Implement the Car class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance and test
var myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
console.log(myCar);
