// Spread operator :-
const obj1 = {
    name : "Vasu Bhatti",
    age : 19
};
const obj2 = {
    email : "abc@gmail.com",
    pwd : "password"
};

// You can spread multiple objects and as well as you can insert a new key value pair
const info = {...obj1,...obj2,hobbies : ["Music","Reading","Coding"]};
console.log(info);