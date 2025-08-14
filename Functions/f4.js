// Hoisting : accessing variable or function before decalaration :-

// it is allowed in function declaration only : we have accessed the 'hello()' function before declaration
hello();
function hello () {
    console.log('Hello World...');
}
// it is not allowed for function expression and arrow function : this will give error
// hello1();
// let hello1 = ()=> {
//     console.log('Hello World...');   
// }

// it is not allowed for 'let' and 'const' variables : this will give error
// console.log(var1);
// let var1 = "Hello World...";

// hoisting allowed for var keyword only : it will show the value 'undefined' :-
console.log(var2);
var var2 = "Hello world...";