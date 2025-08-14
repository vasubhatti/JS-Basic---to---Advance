// filter method :-
// filter method also accepts a callback function as argument and returns an array
// But in filter method function should be a boolean function
const numbers = [2,5,3,9,8];

const ans = numbers.filter((num)=>{
    return num%2 === 0; //boolean function 
});
console.log(ans);





