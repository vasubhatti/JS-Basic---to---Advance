// function returning promise :-

const bucket = ['coffee','chily','rice','vegetables','salt'];

const friedRice = ()=>{
    return new Promise((resolve,reject)=>{
    if(bucket.includes('rice') && bucket.includes('salt') && bucket.includes('vegetables')){
        resolve('Fried Rice');
    }
    else{
        reject("Couldn't do it!");
    }
});
}

friedRice().then((resolved)=>{
    console.log(resolved);
}).catch((rejected)=>{
    console.log(rejected);
});