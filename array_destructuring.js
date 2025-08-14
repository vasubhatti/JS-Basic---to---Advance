const fruits = ["apple","banana","grapes"];
//suppose you want to store 2 array element in a variable, so you can easily 
//do that with array destructuring. With following example :-
let [var1,var2, ...myNewArray] = fruits; // Now var1 & var2 are noraml variables.
console.log("Value of var1 is : ",var1);
console.log("Value of var2 is : ",var2);
console.log(myNewArray);