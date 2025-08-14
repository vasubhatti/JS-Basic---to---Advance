// Promise resolve 
// Promise chaining

// const Pro = Promise.resolve(5);
// Promise.resolve(5).then(value=>{
//     console.log(value);
// })


// then() returns promise

function myPromise(){
    return new Promise((resolve,reject)=>{
        resolve("foo");
    })
}

myPromise()
    .then((value)=>{
        console.log(value);
        value += "bar";
        return value;
    })
    .then((value)=>{
        console.log(value);
        value += "baaz";
        return value;
    })
    .then((value)=>{
        console.log(value);
    })