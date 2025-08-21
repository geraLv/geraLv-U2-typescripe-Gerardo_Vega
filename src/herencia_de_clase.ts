import { Car } from "./clase_con_propiedades_privadas";

class ElectricCar extends Car {
  batteryLife: number = 0;

  charge() {
    console.log("El coche se está cargando");
  }
}

const auto = new ElectricCar("mercedes");

auto.charge();
