// __proto__ is reference 
const obj1 = {
    key1:'value1',
    key2:'value2'
}
const obj2 = Object.create(obj1);//{} empty object
obj2.key3 = 'value3';
console.log(obj2);
// this will show the [[Prototype]] in console which is obj1
// [[Prototype]] and __proto__ both are same but prototype is different

console.log(obj2.__proto__);
