// Parameter destructuring :-
const obj = {
    name: 'Vasu Bhatti',
    age : 19,
    gender : 'male'
};

function myFunc ({name,age,gender}){
    console.log(name);
    console.log(age);
    console.log(gender);
}
myFunc(obj);