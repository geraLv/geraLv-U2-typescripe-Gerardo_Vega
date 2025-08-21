function identity<T>(value: T): T {
  return value;
}

const number = identity<number>(42);
const string = identity<string>("hola");
const boolean = identity<boolean>(true);
const array = identity<Array<number>>([1, 2, 3]);

console.log("number:", number);
console.log("string:", string);
console.log("boolean:", boolean);
console.log("array:", array);
