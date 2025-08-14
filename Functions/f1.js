// Function declaration :-
function greet (){
    console.log("Happy birthday to you...");
}
greet();

function sumOfTwo(num1,num2){
    return num1 + num2;
}
console.log(sumOfTwo(5,7));

function isEven(num1){
    return num1%2 === 0;
}
console.log(isEven(6));

function firstChar(string){
    return string[0];
}
console.log(firstChar("Vasu"));

function isTarget(array,num){
    for(let i=0;i<array.length;i++){
        if(array[i]===num)
            return i;
    }
    return;
}
let a1 = [5,8,9,69,76];
console.log(isTarget(a1,69));