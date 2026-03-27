// Exercise 1

var thisIsANewVariable = 10;
if (thisIsANewVariable == 10) {
  // code block
}

//Exercise 2: Defining Core Data Types (Coding)

let word1 = `This is a string with backticks: ${thisIsANewVariable}`;
let floatNum = 3.45;
let boolean = true;

// Exercise 3: Single-Line Comments (Coding)

// This variable keeps track of the current score
let currentScore = 95;

// Exercise 4: Equality Comparison (Coding)
let stringNum = "100";
let num = 100;
console.log(stringNum == num);
console.log(stringNum === num);

/*
    Section 2: Conditionals and Control Flow
*/

// Exercise 5: Ternary Operator (Coding)

let isWeekend = false;
let schedule = isWeekend ? "Day off" : "Work day";

// Exercise 6: If/Else Structure (Coding)

let userAge = 16;
if (userAge >= 18) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}
// Exercise 7: Logical AND Operator (Coding)
let hasPermission = true;
let itemCount = 3;
if (hasPermission && itemCount < 5) {
  console.log("Ready to process");
}

// Exercise 8: For Loop (Coding)
for (let i = 1; i < 6; i++) {
  console.log(i);
}

// Exercise 9: Loop Control (Coding)
for (let i = 0; i < 10; i++) {
  if (i == 7) break;
}

// Exercise 10: Ensuring Execution (Coding)

let counter = 10;
do {
  console.log("Running once");
} while (counter === 1);

/*
    Section 3: Functions and Data Structures
*/
//Exercise 11: Function Definition (Coding)

function calculateArea(width, height) {
  return width * height;
}
let resultArea = calculateArea(5, 10);

//Exercise 12: Array Manipulation (Coding)
let fruitList = ["Apple", "Banana"];

fruitList.push("Grape");
fruitList.shift();
console.log(fruitList.indexOf("Banana"));

//Exercise 13: Array Copying (Coding)
let originalData = [1, 2, 3, 4, 5];
let clonedData = originalData.slice();

// It does a shallow copy. This means:
// Primitive values (numbers, strings, booleans) are copied by value — changing one won't affect the other
// Objects and arrays inside are copied by reference — both arrays point to the same nested object in memory

// Exercise 14
function Animal(species, sound) {
  this.species = species;
  this.sound = sound;
}

// Exercise 15
let dog = new Animal("Canine", "Woof");
let cat = new Animal("Feline", "Meow");

let animalArray = [dog, cat];
