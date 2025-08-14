// function calling methods for object :-

function personInfo(){
    console.log(`Person name : ${this.firstName}, Person age : ${this.age}.`);
}
function perHob(hobby,favMusician){
    console.log(`hobby : ${hobby}, Musician : ${favMusician}`);
}
const person1 = {
    firstName : 'Dhruvi',
    age : 27,
    about : personInfo,
    hobby : perHob
}
const person2 = {
    firstName : 'Priya',
    age : 24,
    about : personInfo,
    hobby : perHob
}
const person3 = {
    firstName : 'Vasu',
    age : 19,
    about : personInfo,
    hobby : perHob
}

// 1. --> call() :-
// call() accepts object(this) as an argument. In the below example : person1 == this
// if you put person2 : this == person2
person1.about.call(person1);

// 2. -->  apply() :-
// apply method is same as call() but here you can pass function arguments in array format
person2.hobby.apply(person2,['singing','mozart']);

//3.--> bind():-
// bind() is as same as call but it returns the whole function which you can assign to a var
const ans = person3.about.bind(person3);
ans();
