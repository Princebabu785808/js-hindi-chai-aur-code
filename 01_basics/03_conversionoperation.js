// ******************** CONVERSION ***************************
let score = "33abc"

console.log(typeof score) // type check krne ke liye use krte hai 
console.log(typeof(score))// isko bhi type check krne ke liye use krte hai

let valueInNumber = Number(score)
console.log(typeof  valueInNumber)
console.log(valueInNumber)

// "33" =>33
// "33abc" =>NaN
// true =>1; false =>0


let isLoggedIn =1
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

// 1 =>true ; 0 => false 
// "" => false 
// "prince" => true 


let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log( typeof stringNumber)

// 33 => 33 string me conver kr de rha hai


console.log("prince babuuuuuuuuuu")

let hello= 33  
let mallo = String(hello)  // jo name man kre vo use kro bass keyword dhyan rakho like String ,, Boolean ,,Number
console.log(mallo)
console.log( typeof mallo)



//  ************************** OPERATION ********************************************

let value =3
let negValue = -value
console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "hello"
let str2 = " prince"
let str3 = str1+str2
console.log(str3);
console.log(str1+str2);

console.log("1" +2); // output = 12
console.log(1+"2");  // output = 12
console.log(8+2 +"2"); // output =10+2=>102  "If the string appears at the end, we first need to add the initial number. After performing the addition, we can concatenate all the elements to obtain the final output."
console.log("1"+" 2"); // outout =12

console.log(true);//output = true
console.log(+true); // output =1
console.log(+""); // output =0   if we convert empty parenthesis to boolean output will give 0

let num1, num2, num3
num1 = num2 = num3 = 4

let gameCounter = 100
gameCounter++;
console.log(gameCounter); // output =101
++gameCounter
console.log(gameCounter);//outout =102






