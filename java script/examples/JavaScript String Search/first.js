//JavaScript String indexOf()
// let text = "Please locate where 'locate' occurs!";
// let index = text.indexOf("locate");
// console.log(index);

//JavaScript String lastIndexOf()
// let text = "Please locate where 'locate' occurs!";
// let index = text.lastIndexOf("locate");
// console.log(index);


//The lastIndexOf() method returns the index of the last occurrence of a specified text in a string:
// let tet= "Please locate where 'locate' occurs!";
// let index = tet.lastIndexOf("locate");
// console.log(index);
 

//The search() method searches a string for a string (or a regular expression) and returns the position of the match:
//JavaScript String search()
// let text1 = "please locate where 'locate' occurs !";
// let text2=text.search("locate");
// console.log(text2);

//second example:
// let text = "Please locate where 'locate' occurs!";
// let text5 = text.search(/locate/);
// console.log(text5);

//JavaScript String match():
// let text = "The rain in SPAIN stays mainly in the plain";
// let text5 = text.match("SPAIN");
// console.log(text5);

//Perform a search for "ain":
// let text = "The rain in SPAIN stays mainly in the plain";
// let text4 = text.match(/ain/);
// console.log(text4);

//Perform a global search for "ain":
// let text = "The rain in SPAIN stays mainly in the plain";
// let text4 = text.match(/ain/g);
// console.log(text4);

//Perform a global, case-insensitive search for "ain":
let text = "The rain in SPAIN stays mainly in the plain";
let text5=text.match(/ain/gi);
console.log(text5);


//JavaScript String matchAll()
let text1 = "I love cats. Cats are very easy to love. Cats are very popular.";
const iterator1 = text1.matchAll(/Cats/g);

for (const match of iterator1) {
  console.log(match);
}

//JavaScript String includes()
//Check if a string includes "world":
let text7 = "Hello world, welcome to the universe.";
let text8 = text7.includes("world");
console.log(text8);

//Check if a string includes "world". Start at position 12:
let tet = "Hello world, welcome to the universe.";
let you=tet.includes("world", 6);
console.log(you);

//
