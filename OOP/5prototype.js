// prototype = function provides an empty object

function hello(){
    console.log('hello world');
}
// javascript functions ===> function + object

// console.log(hello.name);

// you can add your own properties
hello.myOwnProperty = 'very unique value';
console.log(hello.myOwnProperty);
// name property ---> tells function name
// function provides more useful properties like call(),apply(),bind()


console.log(hello.prototype);
//only functions provide prototype property

hello.prototype.abc = 'abc';
hello.prototype.xyz = 'xyz';
hello.prototype.sing = function(){
    return 'la la la';
}