// Default parameter :-

// const add = (a,b)=> { // old technique
//     if(b === undefined){
//         b=0;
//     }
//     return a+b;
// }
const add = (a,b=0)=> {
    return a+b;
}
console.log(add(4));