function sum(n) {
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

function factorial(num) {
  if (num < 0) return "Factorial not defined for negative numbers";
  let result = 1;
  for (let i = num; i > 0; i--) {
    result *= i;
  }
  return result;
}

function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let firstSum = args[0] + args[1];
    let secondSum = args[2] + args[3];
    return firstSum / secondSum;
  } else {
    return "Invalid number of arguments";
  }
}

let arr = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let num of arr) {
  if (num % 2 !== 0) {
    oddNumbers.push(num);
  }
}

oddNumbers.sort((a, b) => a - b);

let me = {
  firstName: "Sisamila",
  lastName: "Sigabi",
  age: 21,
  favouriteColour: "Purple",
  dreamCar: "Audi e-tron gt ",
};

me.favouriteFood = "Calamari";

delete me.age;

console.log("Sum(5):", sum(5)); // 15
console.log("Sum('abc'):", sum("abc"));
console.log("Factorial(4):", factorial(4)); // 24
console.log("FunkyMath(10, 5):", funkyMath(10, 5)); // -5
console.log("FunkyMath(1, 2, 3):", funkyMath(1, 2, 3)); // 6
console.log("FunkyMath(8, 2, 3, 5):", funkyMath(8, 2, 3, 5)); // 1.25
console.log("Odd Numbers:", oddNumbers); // [1, 33, 45]
console.log("Object 'me':", me);
