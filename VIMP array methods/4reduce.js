// reduce method :-

const numbers = [1,2,3,4,5];

const ans  = numbers.reduce((accumulator,currentValue)=>{
    return accumulator + currentValue ;
});
console.log(ans);

// accumulator      currentValue      return
// 0                1                 1
// 1                2                 3
// 3                3                 6
// 6                4                 10
// 10               5                 15 

// real world example :-

const cart = [
    {productId : 1,productName: 'Mobile', price: 11000},
    {productId : 2,productName: 'Laptop', price: 54000},
    {productId : 3,productName: 'Fridge', price: 19000},
];

const totalPrice = cart.reduce((total, currentPrice)=>{
    return total+ currentPrice.price;
},0); //<--// you can set start starting value of accumulator here

console.log(totalPrice);

// accumulator      currentValue      return
// 0                {}                11000
// 11000            {}                65000
// 65000            {}                84000