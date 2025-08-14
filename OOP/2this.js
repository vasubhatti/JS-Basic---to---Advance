// this keyword :-

function personInfo(){
    console.log(`Person name : ${this.firstName}, Person age : ${this.age}.`);
}

const person1 = {
    firstName : 'Dhruvi',
    age : 27,
    about : personInfo
}
const person2 = {
    firstName : 'Priya',
    age : 24,
    about : personInfo
}
const person3 = {
    firstName : 'Vasu',
    age : 19,
    about : personInfo
}

person1.about();
person2.about();
person3.about();
