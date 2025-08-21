class Car {
  make = "marca de auto";

  drive() {
    console.log("Driving a", this.make);
  }
}

const conductor = new Car();

conductor.drive();
