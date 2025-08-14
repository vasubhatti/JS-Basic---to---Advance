// Function inside function
// You can create as many functions inside a function as you want

function app(){
    console.log("Inside app...");
    const print = ()=> {
        console.log('Hello world...');
    }
    const add = (num1,num2)=> {
        return num1+num2;
    }
    let firstChar = (string)=> {
        return string[0];
    }
    print();
    console.log(add(5,7));
    console.log(firstChar('Bhatti'));
}
app();