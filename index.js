// ============================================
// Assignment 1
// ============================================

// 1.
const q1 = Number("123") + 7;
console.log("Q1:", q1);

// 2.
function checkFalsy(value) {
  return value ? value : "Invalid";
}
console.log("Q2:", checkFalsy(0));

// 3.
let q3Result = [];
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  q3Result.push(i);
}
console.log("Q3:", q3Result.join(", "));

// 4.
function getEvenNumbers(arr) {
  return arr.filter((n) => n % 2 === 0);
}
console.log("Q4:", getEvenNumbers([1, 2, 3, 4, 5]));

// 5.
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}
console.log("Q5:", mergeArrays([1, 2, 3], [4, 5, 6]));

// 6.
function getDayOfWeek(num) {
  switch (num) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day number";
  }
}
console.log("Q6:", getDayOfWeek(2));

// 7.
function getLengths(arr) {
  return arr.map((str) => str.length);
}
console.log("Q7:", getLengths(["a", "ab", "abc"]));

// 8.
function divisibleBy3And5(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  if (num % 3 === 0) return "Divisible by 3 only";
  if (num % 5 === 0) return "Divisible by 5 only";
  return "Not divisible by 3 or 5";
}
console.log("Q8:", divisibleBy3And5(15));

// 9.
const square = (n) => n * n;
console.log("Q9:", square(5));

// 10.
function formatPerson(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}
const person = { name: "John", age: 25 };
console.log("Q10:", formatPerson(person));

// 11.
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
console.log("Q11:", sum(1, 2, 3, 4, 5));

// 12.
function promiseSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Success"), 3000);
  });
}

// 13.
function findLargest(arr) {
  return Math.max(...arr);
}
console.log("Q13:", findLargest([1, 3, 7, 2, 4]));

// 14.
function getKeys(obj) {
  return Object.keys(obj);
}
console.log("Q14:", getKeys({ name: "John", age: 30 }));

// 15.
function splitIntoWords(str) {
  return str.split(" ");
}
console.log("Q15:", splitIntoWords("The quick brown fox"));
