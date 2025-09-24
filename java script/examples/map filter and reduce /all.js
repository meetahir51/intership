
//map
const numbers = [1, 2, 3];
    const doubledNumbers = numbers.map(num => num * 2); 
console.log(doubledNumbers);

//filter:
const ages = [10,25,,18,30];
const adults = ages.filter(age => age >= 18);
console.log(adults);

//reduce:
const nmbers = [1,2,3,4];
const sum = nmbers.reduce((acc,curr) => acc + curr, 0);
console.log(sum);
