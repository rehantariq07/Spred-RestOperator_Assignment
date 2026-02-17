// Coded by Rehan Tariq
// ===============================
// ✅ Rest Operator 
// ===============================

// 1️⃣ sumAll
function sumAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}
console.log("sumAll:", sumAll(1, 2, 3, 4));


// 2️⃣ findMax
function findMax(...numbers) {
  return Math.max(...numbers);
}
console.log("findMax:", findMax(10, 5, 20, 8));


// 3️⃣ greetUsers
function greetUsers(message, ...names) {
  return `${message}: ${names.join(", ")}`;
}
console.log(greetUsers("Hello", "Ali", "Ahmed", "Sara"));


// 4️⃣ Array destructuring with rest
let numbersArray = [10, 20, 30, 40, 50];
let [firstValue, secondValue, ...remainingValues] = numbersArray;
console.log("First:", firstValue);
console.log("Second:", secondValue);
console.log("Rest:", remainingValues);


// 5️⃣ Object destructuring with rest
let student = {
  name: "Ali",
  age: 20,
  class: "JS",
  city: "Karachi"
};
let { name: studentName, ...otherDetails } = student;
console.log("Name:", studentName);
console.log("Rest object:", otherDetails);


// 6️⃣ First item + rest
function storeItems(firstItem, ...others) {
  return { firstItem, others };
}
console.log("storeItems:", storeItems(1, 2, 3, 4));


// 7️⃣ filterEven
function filterEven(...numbers) {
  return numbers.filter(num => num % 2 === 0);
}
console.log("Even numbers:", filterEven(1, 2, 3, 4, 5, 6));


// 8️⃣ Rest must be last parameter
// ❌ This causes error
// function wrong(...nums, last) {}


// 9️⃣ Strings → sentence
function makeSentence(...words) {
  return words.join(" ");
}
console.log("Sentence:", makeSentence("JavaScript", "is", "awesome"));


// 🔟 Double first + return rest
function processNumbers(first, ...rest) {
  return {
    doubledFirst: first * 2,
    restArray: rest
  };
}
console.log("processNumbers:", processNumbers(5, 10, 15, 20));



// ===============================
// ✅ Spread Operator — Working Code
// ===============================

// 1️⃣ Copy array
let originalArray = [1, 2, 3];
let copiedArray = [...originalArray];
copiedArray.push(4);
console.log("Original array:", originalArray);
console.log("Copied array:", copiedArray);


// 2️⃣ Merge arrays
let arrayA = [1, 2];
let arrayB = [3, 4];
let mergedArray = [...arrayA, ...arrayB];
console.log("Merged:", mergedArray);


// 3️⃣ Insert values in middle
let baseArray = [1, 2, 6, 7];
let newArray = [1, 2, ...[3, 4, 5], 6, 7];
console.log("Inserted array:", newArray);


// 4️⃣ Pass array to function
function addThreeNumbers(a, b, c) {
  return a + b + c;
}
let values = [1, 2, 3];
console.log("Spread function:", addThreeNumbers(...values));


// 5️⃣ Copy object + add property
let user = { name: "Ali", age: 20 };
let newUser = { ...user, city: "Karachi" };
console.log("New user:", newUser);


// 6️⃣ Override property
let updatedUser = { ...user, age: 25 };
console.log("Updated user:", updatedUser);


// 7️⃣ Nested object shallow copy
let originalObject = {
  name: "Ali",
  address: { city: "Karachi" }
};
let copiedObject = { ...originalObject };
copiedObject.address.city = "Lahore";
console.log("Original after change:", originalObject);


// 8️⃣ Remove duplicates
let duplicateArray = [1, 2, 2, 3, 4, 4];
let uniqueArray = [...new Set(duplicateArray)];
console.log("Unique array:", uniqueArray);


// 9️⃣ Reverse without modifying original
let arrToReverse = [1, 2, 3];
let reversedArray = [...arrToReverse].reverse();
console.log("Original:", arrToReverse);
console.log("Reversed:", reversedArray);


// 🔟 Combine objects
function combineData(obj1, obj2) {
  return { ...obj1, ...obj2 };
}
console.log(
  "Combined objects:",
  combineData({ name: "Ali", age: 20 }, { age: 25, city: "Karachi" })
);
