// x=90;
// if(x===90){
//     console.log('yes , value is equal');
// }

// //else-if
// if(x==='90'){    console.log('yes , value is equal');
// }
// else{
//         console.log('no , value is not equal');
// }

// //else-if
// if(x!=90){
//     console.log('yes,value is not equal');
// }
// else if(x===90){
//     console.log('yes , value is equal');
// }
// else{
//     console.log('invalid');
// }

//example
x = 90;
if (x != 90) {
    console.log('yes,value is equal');
}
else if (x === 90) {
    console.log('yes,value is not equal');
}
else {
    console.log('invalid')
}

//switch 
day = 'Tuesday';
switch (day) {
    case 'Monday':
        console.log('Today is Monday');
        break;
    case 'Tuesday':
        console.log('Today is Tuesday');
        break;
    case 'Wednesday':
        console.log('Today is Wednesday');
        break;
    default:
        console.log('invalid day');
}

//for loop
for(let i =0; i<=9;i++){
    console.log('number',i);
    
}
//for in loop
const person = {fname:"John", lname:"Doe", age:25};
for (let i in person){
    console.log(person[i]);
}
