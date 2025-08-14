// Local scope VS function scope
// let and const are local scope
// var is function scope

{
    let firstName = "Vasu";
    console.log(firstName);
}
// console.log(firstName);

function myFunc(){
    if(true){
        var lastName = "Bhatti"; // you can access this varibale anywhere inside the function
        console.log(lastName);
    }
    console.log(lastName);
}
myFunc();
console.log(lastName); // it is not allowed here
