//JavaScript Array length:
//The length property returns the length (size) of an array:

// const frutis = ["Banana", "Orange", "Apple", "Mango"];
// let size = frutis.length;
// console.log(size);

//The length property can also be used to set the length of an array:
// const frutis = ["Banana", "Orange", "Apple", "Mango"];
// frutis.length = 2;
// console.log(frutis);

// JavaScript Array toString():
// const frutis = ["Banana", "Orange", "Apple", "Mango"];
// let myList = frutis.toString();
// console.log(myList);

//JavaScript Array at()
// const frutis = ["Banana", "Orange", "Apple", "Mango"];
// let fruts = frutis.at(2);
// console.log(fruts);

//JavaScript Array join()
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.join(" * "));

//JavaScript Array pop()
// const fruits = ["Banana", "Orange","Apple","Mango"];
// console.log(fruits);
// fruits.pop();
// console.log(fruits);

//JavaScript Array push()
// const fruits = ["Banana", "Orange","Apple","Mango"];
// fruits.push("Kiwi");
// console.log(fruits);

//JavaScript Array shift()
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.shift();
// console.log(fruits);

//The shift() method returns the value that was "shifted out":
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// let fruit = fruits.shift();
// console.log(fruits);



//JavaScript Array unshift()
//The unshift() method adds a new element to an array (at the beginning), and "unshifts" older elements:
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.unshift("Lemon");
// console.log(fruits);

//JavaScript Array concat()
//The concat() method creates a new array by merging (concatenating) existing arrays:
// const myGirls = ["Cecilie", "Lone"];
// const myBoys = ["Emil", "Tobias", "Linus"];
// const mychildren = myGirls.concat(myBoys);
// console.log(myChildren);

//Example (Merging Three Arrays)
// const arr1 = ["Cecilie", "Lone"];
// const arr2 = ["Emil", "Tobias", "Linus"];
// const arr3 = ["Robin", "Morgan"];
// const myChildren = arr1.concat(arr2, arr3);
// console.log(myChildren);

//Example (Merging an Array with Values):
// const arr1 = ["Emil", "Tobias", "Linus"];
// const mychhildren = arr1.concat("peter");
// console.log(mychhildren);

//JavaScript Array slice()
//The slice() method slices out a piece of an array into a new array:
// const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"]
// const citrus = fruits.slice(1);
// console.log(citrus);

//Slice out a part of an array starting from array element 3 ("Apple"):
// const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
// const citrus = fruits.slice(3);
// console.log(citrus);

//JavaScript Array splice()
//The splice() method can be used to add new items to an array:
const fruits = ["Banana", " Orange", "Apple", "Mango"];
fruits.splice(2,0,"Lemon", "kiwi");
console.log(fruits);

//Using splice() to Remove Elements
const frruits = ["Banana", "Orange", " Apple", "Mango"];
frruits.splice(0,1);
console.log(frruits);




