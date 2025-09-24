//one:

// const input = [1, 2, 3, 4, 5];

// console.log(
//   input.map(function (num) {
//     return Math.pow(num, 2);
//   });


//other:

// const input = [1, 2, 3, 4, 5];

// console.log(input.map(num => num * num));


//Sum of every positive element
/* const  input = [1, -4, 12, 0, -3, 29, -150];
console.log(
    input
    .filter(function (num){
        return num > 0; 
    })
    .reduce(function(accumulator,currentvalue){
        return accumulator + currentvalue;
    },0)
);
*/



//Calculate median and mean
// const input = [12, 46, 32, 64];

//     input.sort((a,b) => a - b);

//    const result =  input.reduce(
//         (accumulator, currentValue, index, array) => {
//             accumulator.mean += currentValue / array.length;

//             if(array.length %2 === 0){
//                 if(index === array.length / 2 -1){
//                     accumulator.median += currentValue;

//                 }else if(index === array.length / 2){
//                     accumulator.median += currentValue;
//                     accumulator.median /= 2;
//                 }
//             }else{
//                 if(index === (array.length - 1) / 2){
//                     accumulator.median = currentValue;

//                 }
//             }
//             return accumulator;
//         },
//         {mean: 0, median: 0}
//     );

// console.log(result);


//Get name initials:
// const input = "George Raymond Richard Martin";

//    const result = input
//         .split(" ")
//         .map(function (word){
//             return word[0];
//         })
//         .join(" ");
// console.log(result);

//Age difference from the youngest and oldest:
// const input =[
//     {
//         name: "John",
//         age:13,
//     },
//     {
//         name:"Mark",
//         age:56,
//     },
//     {
//         name: "Rachel",
//         age: 45,
//     },
//     {
//         name:"Nate",
//         age:67,
//     },
//     {
//         name: "Jennifer",
//         age: 65,
//     },
// ];
// const ages = input.map((person) => person.age);

// console.log([
//     Math.min(...ages),
//     Math.max(...ages),
//     Math.max(...ages) - Math.min(...ages)
// ]);

//Numeronyms:
// const  input = "Every developer likes to mix kubernetes and javascript";

// const createNumeronym = (word) =>
//     word[0] + (word.length - 2) + word[word.length - 1];

// console.log(
// input 
//     .split(" ")
//     .map(function (word){
//         if (word.length >= 4){
//             return createNumeronym(word);
//         }
//         return word;
//     })
//     .join(" ")
// );

//n! with Map and Reduce
// const input = 6;

// const array = new Array(input).fill(null);

// console.log(
//     array
//     .map(function (currentValue, index){
//     return index + 1;
// })
//     .reduce(function (accumulator, currentValue){
//         return accumulator * currentValue;
//     })

// );


//Count elements in array of arrays:
// const input = [
//     ["a","b","c"],
//     ["c","d","f"],
//     ["d","f","g"],
// ];
// console.log(

// input.flat().reduce((accumulator,currentValue) => {
//     if (accumulator[currentValue]){
//         accumulator[currentValue] += 1;
//     }else{
//         accumulator[currentValue] =1;
//     }
//     return accumulator;
// },{})
// );

//High performing students:
// const students = [
//     {name: "Alice", scores:[90, 85, 92]},
//     {name: "Bob", scores : [75, 80, 85]},
//     {name: "Charlie",scores:[90, 95, 85]},
//     {name:" Jack", scores: [100,100,100]}
// ];

//     const studentAverages = students.map(student => {
//   const sum = student.scores.reduce((acc, score) => acc + score);
//   return { name: student.name, average: sum / student.scores.length };
// });
//     const highPerformers = studentAverages.filter(student => student.average > 90)

//     console.log(highPerformers);
    
    
//High Priced Product Categories
// const Product = [
//     { name: "product 1", price: 20, category: "Electronics" },
//     { name: "product 2", price: 30, category: "Clothes" },
//     { name: "product 3", price: 40, category: "Electronics" },
//     { name: "product 4", price: 50, category: "Clothes" },
//     { name: "product 5", price: 60, category: "Clothes" },
//     { name: "product 6", price: 70, category: "Electronics" },
//     { name: "product 7", price: 80, category: "Clothes" },
//     { name: "product 8", price: 90, category: "Electronics" },
// ]

// const productsByCategory = Product.reduce((acc, Product) => {
//     const category = Product.category;
//     if (!acc[category]) {
//         acc[category] = [];
//     }
//     acc[category].push(Product);
//     return acc;

// }, {});

// //use map 
// const avgPriceByCategory = Object.keys(productsByCategory).map(category => {
//     const sum = productsByCategory[category].reduce((acc, Product) => acc + Product.price, 0);
//     return { category: category, average: sum / productsByCategory[category].length };

// });

// const highPricedCategories = avgPriceByCategory.filter(category => category.average > 50);

// console.log(highPricedCategories);

//HR VS IT Department
const employees = [
    { name: "John", salary: 50000, department: "IT"},
    { name: "Jane", salary: 60000, department: "HR"},
    {name: "Bob", salary: 55000, department: "IT"},
    {name: "Sophie", salary: 75000, department: "HR"},
    {name: "Mike", salary: 65000, department: "IT"},
    {name: "Emily", salary: 80000, department: "HR"},
    {name: "David", salary: 70000, department: "IT"}
];

const employeesByDepartment = employees.reduce((acc, employee) => {
    const department = employee.department;
    if(!acc[department]){
        acc[department] = [];
    }
    acc[department].push(employee);
    return acc;
}, {});

//use map:
const avgSalaryByDepartment = Object.keys(employeesByDepartment).map(department => {
    const sum = employeesByDepartment[department].reduce((acc,emp) => acc + emp.salary, 0);
    return {department: department, average: sum / employeesByDepartment[department].length};

});

// use filter:
const highPricedDepartments = avgSalaryByDepartment.filter(department => department.average > 65000);

console.log(highPricedDepartments);
