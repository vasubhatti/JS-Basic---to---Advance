// find method is used to find elements of array based on our callback function
// find method accepts callback function as argument
// it does not return any array but returns a single element
// it finds the element based on our condition and when the element satisfies the conditions it simply returns it

let animals = ['cat','dog','cow','buffalo','tiger','lion','elephant'];

function is3(string){
    return string.length === 3;
};

console.log(animals.find(is3));