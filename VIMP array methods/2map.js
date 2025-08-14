// map method :-
// .map method receives callback function as an argument
// Unlike forEach, map returns an array 
/*In the following exampel we want to calculate the square of the numbers 
  map method accepts the callback function and returns the array of square numbers*/
const numbers = [2,5,3,9,8];

const ans = numbers.map((num)=>{ // callback function as argument
    return num * num;
});
console.log(ans); // returns an array
