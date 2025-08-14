// Example of class :-

class createUser {
    constructor(firstName,lastName,email,age,address){
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.age = age;
        this.address = address;
    }
    about(){
        return `${this.firstName} is ${this.age} yers old.`;
    }
    is18(){
        return this.age >= 18;
    }
    sing(){
        return 'la la la';
    }
};


const user1 = new createUser('Vasu','Bhatti','vasu@gmail.com',19,'Gondal');
const user2 = new createUser('Keval','Bhaskar','keval@gmail.com',19,'Gondal');
console.log(user1);
console.log(user1.about());
console.log(createUser.prototype);