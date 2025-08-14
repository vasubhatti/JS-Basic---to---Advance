// every() :-
// every() is a boolean method, it returns true or false
// every() gives true only if all elements of array staisfy the condition of callback function

const numbers = [2,4,6,8,10];

const ans = numbers.every((n)=>{
    return n%2 === 0;
});
console.log(ans);


// real world example
const products = [
    {proId:1,proName:'p1',price:25000},
    {proId:2,proName:'p2',price:40000},
    {proId:3,proName:'p3',price:55000},
];

let under50k = products.every((pro)=>{
    return pro.price < 50000;
})

console.log(under50k);