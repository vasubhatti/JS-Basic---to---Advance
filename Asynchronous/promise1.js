// Promise refers to future value that we don't know now but it will be there in future

const bucket = ['coffee','chily','rice','vegetables','salt'];

// Produce :-

const ricePromise = new Promise((resolve,reject)=>{ // Promise : constructor , resolve & reject : executor func
    if(bucket.includes('rice') && bucket.includes('salt') && bucket.includes('vegetables')){
        resolve('Fried Rice');
    }
    else{
        reject("Couldn't do it!");
    }
});

// Consume :-

// ricePromise.then((resolved)=>{
//     console.log(resolved);
// },(rejected)=>{
//     console.log(rejected);
// })

ricePromise.then((resolved)=>{
    console.log(resolved);
}).catch((rejected)=>{
    console.log(rejected);
})