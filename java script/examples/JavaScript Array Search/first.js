//JavaScript Array indexOf()
//The indexOf() method returns the index (position) of the first occurrence of
// a string in a string, or it returns -1 if the string is not found:

const fruits = ["Aplle","Orange","Apple","Mango"];
let position = fruits.indexOf("Aplle");
console.log(position);

//JavaScript Array lastIndexOf()
//Array.lastIndexOf() is the same as Array.indexOf(), but returns the position of the last 
// occurrence of the specified element.
const frruits = ["Apple", "orange","apple","Mango"];
let poosition = frruits.lastIndexOf("apple")+1;
console.log(poosition);

 //JavaScript Array includes()
 //ECMAScript 2016 introduced Array.includes() to arrays. 
 // This allows us to check if an element is present in an array (including NaN, unlike indexOf).
//  const frruts =["Banana", "Orange", "Apple", "Mango"];
//  const ff = frruts.includes("Mango");
//  console.log(ff);
 
 //JavaScript Array find()
//The find() method returns the value of the first array element that passes a test function.

// const number=[4,9,16,25,29];
// let first = number.find(myfunction);

// function myfunction(value,index,array){
//     return value>18;
// }
// console.log(99);

//JavaScript Array findIndex()
// const number =[4,9,16,25,29];
// let first = number.findIndex(myfunction);

// function myfunction(value, index, array){
//     return value > 18;

// }
// console.log(first);

//JavaScript Array findLast() Method
// const temp = [27,28,30,40,42,35,30];
// let hihg=temp.findLast(x=> x > 40);
// console.log(hihg);

//JavaScript Array findLastIndex() Method
const temp = [27, 28, 30, 40, 42, 35, 30];
let pos = temp.findLastIndex(x => x > 40);
console.log(pos);




