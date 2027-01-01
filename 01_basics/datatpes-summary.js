// primitive 
// 7-types : String, Number,Boolean,null,undefined,Symbol,BigInt

const score =100
const scoreValue = 100.3

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); // this statement gives false result 
 
//const bigNumber = 234567890567345678


//Reference (Non-Primitive)
// Array, Objects, Functions

const heros = ["shakitman", "naagraj", "doga"]
let myObj = {
    name: "prince" ,
    age : 22 ,
}
console.log(myObj);

const myFunction = function(){
    console.log("Hello World")
}
console.log(typeof anotherId)
