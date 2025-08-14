// new keyword :-
// new keyword is useful for avoiding manual prototype chaining
// 1.) create empty object this = {}
// 2.) add properties and returns
// 3.) sets __proto__ to functions prototype

// example :  if you use new keyword you do not have to write : Object.create(createUser.prototype)
// And if you are using new keyword you should write 'this' keyword in constructer function
function createUser(firstName,age) { //constructor function
    this.firstName = firstName,
    this.age = age
}
createUser.prototype.about = function(){
    console.log(this.firstName, this.age);
}

const user1 = new createUser('vasu',19);
user1.about();

