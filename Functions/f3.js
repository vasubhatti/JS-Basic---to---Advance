// Arrow Function :-
// Arrow function helps to reduce the syntax of declaring a function
/* '() =>' is as same as 'function ()' you can ommit the function keyword 
and write '=>' after ()*/
const  greet = () => { 
    console.log("Happy birthday to you...");
}
greet();

const sumOfTwo = (num1,num2) => {
    return num1 + num2;
}
console.log(sumOfTwo(5,7));

// if you have only 1 argument to the function you can ommit the '()' braces
const isEven = num1 => { 
    return num1%2 === 0; // this entire expression returns true or false
}
console.log(isEven(6));

// same as above
const firstChar = string => {
    return string[0];
}
console.log(firstChar("Vasu"));

const isTarget =  (array,num) =>{
    for(let i=0;i<array.length;i++){
        if(array[i]===num)
            return i;
    }
    return;
}
let a1 = [5,8,9,69,76];
console.log(isTarget(a1,69));