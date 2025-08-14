// Dot VS Bracket Notation
let key = 'email';
const person = {
    name : "Vasu Bhatti",
    age : 19,
    'person hobbies' : ["Reading","Music","Exercise"]
}
// If you want to access key of more than one word then '[]' notation is useful
console.log(person["person hobbies"]); 
 
//Bracket notation is useful to add a new key in object
// Suppose if you want to add a key 'email' which is stored in key variable 
person[key] = "vasubhatti@gmail.com"; // person[key]--> computed value
console.log(person);
