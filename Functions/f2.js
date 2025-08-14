// Function expression :-
// "Function expression is nothing but assignment of a function to a variable"
const  greet = function(){
    console.log("Happy birthday to you...");
}
greet();

const sumOfTwo = function (num1,num2){
    return num1 + num2;
}
console.log(sumOfTwo(5,7));

const isEven = function (num1){
    return num1%2 === 0;
}
console.log(isEven(6));

const firstChar = function (string){
    return string[0];
}
console.log(firstChar("Vasu"));

const isTarget = function (array,num){
    for(let i=0;i<array.length;i++){
        if(array[i]===num)
            return i;
    }
    return;
}
let a1 = [5,8,9,69,76];
console.log(isTarget(a1,69));