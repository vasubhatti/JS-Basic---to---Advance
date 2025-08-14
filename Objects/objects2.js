// Itrate Object
//--> for in loop :-
const person = {
    name : "Vasu Bhatti",
    age : 19,
    'person hobbies' : ["Reading","Music","Exercise"]
};

for(let key in person){
    console.log(key,' : ',person[key]);
}

//--> Object.keys() :-
for(let key of Object.keys(person)){ //Object.keys() returns array that's why we use for of loop.
    console.log(person[key]);
}