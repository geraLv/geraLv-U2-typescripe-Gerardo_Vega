interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(public radius: number) {}
  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

const nuevoCirculo = new Circle(3);
console.log("Area del ciruclo: ", nuevoCirculo.area().toFixed(2));
