export class Car {
  #make: string = "marca de auto";

  constructor(make: string) {
    this.#make = make;
  }

  drive(): void {
    console.log("Driving a", this.#make);
  }

  getMake() {
    console.log(this.#make);
  }
}

const conductor = new Car("motorola");

// conductor.drive();
conductor.getMake();
