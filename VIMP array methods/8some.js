// some():-
// some() is a boolean method, it returns true or false
// some() gives true even if one element of array staisfy the condition of callback function
const numbers = [2,4,6,8,9,10];

const ans = numbers.some((n)=>{
    return n%2 !== 0;
});

console.log(ans);