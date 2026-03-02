class Car {
  #brand;
  #model;
  speed = 0;  
  isTrunkOpen = false;

  constructor(brand, model) {
    this.#brand = brand,
    this.#model = model
  }

  displayInfo() {
    console.log(`${this.#brand} ${this.#model}, Speed: ${this.speed}km/h`)
  }

  go() {
    if(this.isTrunkOpen) return console.log('Cannot go, trunk is open');
    this.speed === 100 ? this.speed : this.speed += 5;
  }

  brake() {
    this.speed === 0 ? this.speed : this.speed -= 5;
  }

  openTrunk() {
    if(this.speed > 0) return console.log('Cannot open trunk, car is going');
    this.isTrunkOpen = true;
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car { 
  acceleration;

  constructor(brand, model, acceleration) {
    super(brand, model);
    this.acceleration = acceleration;
    this.isTrunkOpen = null;
  }

  go() {
    this.speed === 300 ? this.speed : this.speed += this.acceleration;
  }

  openTrunk() {}
  closeTrunk() {}
}

const car1 = new Car('Toyota', 'Corolla');
const car2 = new Car('Tesla', 'Model 3')

car1.go();car1.go();car1.go();car1.go();car1.brake();
car2.go();car2.brake();car2.go();car2.brake();car2.go();car2.go();
car1.displayInfo();
car2.displayInfo();

car1.openTrunk();
car2.brake();car2.brake();
car2.openTrunk();
car2.go();
console.log(car1,car2);

const car3 = new RaceCar('McLaren', 'F1', 20);
console.log(car3);

car3.go();car3.go();car3.go(); car3.closeTrunk(); car3.openTrunk();
console.log(car3);

