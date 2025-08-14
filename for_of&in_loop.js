// first of all link this js file into index.html file
const fruits = ["apple","banana","grapes"];
let newArray = [];
for(let fruit of fruits){
    newArray.push(fruit.toUpperCase());
}
console.log(newArray);
// FOR IN LOOP
for(let index in fruits){
    console.log(index);
}
console.log(newArray);