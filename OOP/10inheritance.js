// inheritance example :-

class Animal {
    constructor(name,age){
        this.name = name,
        this.age = age
    }
    eat(){
        return `${this.name} is eating`;
    }
    isSuperCute(){
        return this.age<=1;
    }
    isCute(){
        return true;
    }
}

const animal1 = new Animal('cat',2);
console.log(animal1.eat());
console.log(animal1.isCute());

class Dog extends Animal{
    constructor(name,age,speed){
        super(name,age);
        this.speed = speed;
    }
    run(){
        return `${this.name} run at ${this.speed}kmph.`;
    }
    eat(){
        return "child class eat method";
    }
}

const dog1 = new Dog('bhuro',3,45);
console.log(dog1.eat());
console.log(dog1.run());
