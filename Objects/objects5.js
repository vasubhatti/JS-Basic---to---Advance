// Object desturcturing :-
const obj = {
    name : "Vasu Bhatti",
    age : 19,
    hobbies : ["Reading","Music","Coding"],
    email : "vasu@gmail.com"
};

const {name: var1,age:var2, ...var3} = obj;
console.log(var1);
console.log(var2);
console.log(var3);