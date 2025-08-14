// cloning object using Object.assign() :-
// you can also clone the object using spread operator

const obj1 = {
    key1 : 'value1',
    key2 : 'value2'
}

const obj2 = Object.assign({},obj1);
obj2.key3 = 'value3';
console.log(obj2);