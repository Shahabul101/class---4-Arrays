//Arrays Basis Method.
//push

let fruits = [ "Apple", "Orange", "Bnana"]
fruits.push("Mango");
console.log(fruits.length);

//pop

let Namber = [10,20,30];
let lest = Namber.pop();
console.log( lest);
console.log(Namber);

//unshift 
let  fruits = ["Banana", "Mango", ];
fruits.unshift("Apple");
console.log(fruits);

//shift
let fruits = ["Apple", "Banana", "Mango"];
let first = fruits.shift();
console.log(first);
console.log( fruits);

//splice 
let fruits = ["Apple", "Bnana", "Mango", "Orange"];
fruits.splice(1.2);
console.log(fruits);

//reverse 
let Namber = [1,2,3,4,5];
Namber.reverse();
console.log(Namber);

//sort
let fruits = ["Banana", "Apple", "Mango", "Orange"];
fruits.sort ();
console.log(fruits);

//even
function isEven(Namber){
    return Namber%2===0;

}
console.log(isEven(6));
console.log(isEven(7));

