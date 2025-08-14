// sort method :-
// sort method is useful to sort arrays and it sorts the data based on ASCII values

/* suppose you want to sort the following numbers and for that you use sort method but it will give a weird output */
const numbers = [5,3000,1200,9,4,400];
console.log(numbers.sort());
/* output : (1200,3000,4,400,5,9) is not in ascending order because JavaScript converts the numbers in string 
   and it focuses on only first character ex: 1200 --> firts chr is 1 and ASCII value of 1 is higher than the 
   smallest value 4. So 1200 is first,3000,is second and...*/ 

// --> remember that it not returns any array but it make changes in the original array

/* If you want to sort it in ascending order you can pass a callback function as argument with to parameters
to sort in ascending order : return a-b; to sort in desecnding order : return b-a;*/
console.log(numbers.sort((a,b)=>{
    return a-b;
}));

// In the case of strings Uppercase letters' preference is high due to ASCII values
let users = ['Vasu','keval','thummar','deep','dodiya','meet'];
console.log(users.slice(0).sort());


// real world example to understand sort method
const products = [
    {productId:1,productName:'p1',price:11000},
    {productId:2,productName:'p2',price:54000},
    {productId:3,productName:'p3',price:19000},
];

// sort() make changes in the original array that why you should work on the clone of array
const lowToHigh = products.slice(0).sort((a,b)=>{
    return a.price - b.price;
});
console.log(lowToHigh);

const highToLow = products.slice(0).sort((a,b)=>{
    return  b.price - a.price;
});
console.log(highToLow);