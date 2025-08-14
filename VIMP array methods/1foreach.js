// forEach() :-
const numbers = [4,7,6,5,8];

function callback(number,index){
    console.log(`Number is ${number} & index is ${index}`);
}
 
// It accepts callback function as an argument
numbers.forEach(callback);
console.log('------------------');
// you can also create a function as argument :-
// remember that 1st argument should be value and 2nd argument should be index
numbers.forEach((number,index)=>{
    console.log(`Number : ${number} -> ${index}`);
})

// you can also use for of loop istead this
for(let number of numbers){
    console.log(number);
}