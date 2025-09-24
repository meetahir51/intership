//Prevent Object Mutation
let obj = {
  name:"FreeCodeCamp",
  review:"Awesome"
};
Object.freeze(obj);
obj.review = "bad";
obj.newProp = "Test";
console.log(obj); 

//arrow function
// function add(a,b){return a+b}
const add =()=>{return}
const myFunc = () => "value";
console.log(myFunc());

//rest param
function sum(a,b){
    return a+b;
}
console.log(sum(60,90,90));
function howMany(...args) {
  return "You have passed " + args.length + " arguments.";
}
console.log(howMany(0, 1, 2));
console.log(howMany("string", null, [1, 2, 3], { }));

//spread operator
const arr = [6, 89, 3, 45];
const maximus = Math.max(...arr);
console.log(maximus);
