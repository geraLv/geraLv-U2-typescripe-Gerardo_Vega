class Car {
  make: string = "marca de auto";

  constructor(make: string) {
    this.make = make;
  }

  drive() {
    console.log("Driving a", this.make);
  }
}

const conductor = new Car("motorola");

conductor.drive();
