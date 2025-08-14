// Function callback :-
// When you accept a function as a parameter of another function it is called callback function
function hi(){
    console.log('hi vasu i am callback function ...');
}
function hello(callback){
    console.log(callback);
    callback();
}
hello(hi);