// method = function inside object

const person = {
    firstName:'Vasu',
    age :19,
    about: function(){
        console.log(`name is ${this.firstName} and age is ${this.age}`);
    }
};

person.about();