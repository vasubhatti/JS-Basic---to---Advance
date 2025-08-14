// Sets (it is iterable)
// stores data
// set also have its own methods
// No index-based access
// Order is not guaranteed
// unique items only (No duplicate items allowed)

const items = ['item1','item2','item3'];
const numbers = new Set();
numbers.add(1);
numbers.add(2);
numbers.add(3);
numbers.add(4);
numbers.add(5);
numbers.add(6);
numbers.add(items);
console.log(numbers.has(1));
for(let number of numbers){
    console.log(number);
}


// you can use it for eliminating duplicates in array
const myArray = [1,2,3,1,2,4,4,6,5,4,5,6];
const unique = new Set(myArray);
console.log(unique);