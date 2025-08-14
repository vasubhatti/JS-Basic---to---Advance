// Example of prototype 

function createUser(firstName,lastName,email,age,address){
    const user = Object.create(createUser.prototype);
    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;
    user.age = age;
    user.address = address;
    return user;
}
createUser.prototype.about = function(){
    return `${this.firstName} is ${this.age} yers old.`;
}
createUser.prototype.is18 = function(){
    return this.age >= 18;
}
createUser.prototype.sing = function(){
    return 'la la la';
}

const user1 = createUser('Vasu','Bhatti','vasu@gmail.com',19,'Gondal');
const user2 = createUser('Keval','Bhaskar','keval@gmail.com',19,'Gondal');
console.log(user1);
console.log(user1.about());