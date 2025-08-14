// lexical scope :-
let var1 = 1;
function myApp(){
    // let var1 = 2;
    const myFunc = function(){
        // let var1 = 3;
        console.log(var1);
    }
    // console.log(var1);
    myFunc();
}
myApp();