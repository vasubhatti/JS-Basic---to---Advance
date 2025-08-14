// --> Objects are reference types
// --> Ojects are good for real world data
// --> Unlike Array, Object doesn't have index

// Creating Object
const person = {
    name : "Vasu Bhatti",
    age : 19,
    hobbies : ["Reading","Music","Exercise"]
};

console.log(typeof person);

// Accessing properties
console.log(person.age);
console.log(person.name);
console.log(person.hobbies);
//console.log(person);

//Adding new key to object
person.gender = "Male";
console.log(person);



