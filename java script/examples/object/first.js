const person={name:'meet',city:'jnd'}
console.log(person);

//new value add in object
person.rollno=39;
console.log(person);

//delet:
console.log(delete person.city);
console.log(person);

//accessing javascript properties
console.log(person.name);
console.log(person['name'])

//concate object:
const concateob= 'my name is ' + ' ' + person.name + ' ' + person.rollno;
console.log(concateob);


//method
console.log(Object.entries(person));
console.log(Object.values(person));
console.log(Object.keys(person));

//nested objects
myobj = {
    name:"meet",
    age :30,
    mycars:{
        car1:"ford",
        car2:"bmw",
        car3:"fiat"
    }
}
console.log(myobj.mycars.car1);


//example
const car ={type:"fiat",model:"500",color:"white"};
console.log(car);

//passing object
const per = {
    firstname:"meet",
    lastname:"karangiya",
    age:50,
    eyecolor:"yello"
};
console.log(per);

//This example creates an empty JavaScript object, and then adds 4 properties:
const pson = {};
 //add properties
 pson.firstname = "meet";
 pson.lastname = "ahir";
 pson.age = 50;
 pson.eyecolor = "blue";
 console.log(pson);

 //This example create a new JavaScript object using new Object(), and then adds 4 properties:

const pn = new Object();

pn.firstname= "meet";
pn.lastName = "Doe";
pn.age = 50;
pn.eyeColor = "blue";
console.log(pn);

//You can access object properties in two ways:

const ps={
    firstname:"mm",
    lastName:"doe",
    id :5566
}
console.log(ps);

//JavaScript Object Methods
const stat = {
    firstName:"root",
    lastName:"kok",
    id :5566,
    fullname:function(){
        return this.firstName + " " + this.lastName;

    }
};
console.log(stat.fullname());

//example
const on = {
    firstName:"john",
    lastName:"doe",
    age:50,eyeColor:"blue"
}
const x = on;
x.age = 10;
console.log(x);


