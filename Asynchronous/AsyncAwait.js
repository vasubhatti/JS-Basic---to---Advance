// async & await :-

const URL = "https://jsonplaceholder.typicode.com/posts";

async function getPost(){ // async function always returns Promise
    const response = await fetch(URL); // waits until it resolves
    if(!response.ok){
    throw new Error("Something went wrong!");
    }
    const data = await response.json(); // waits until it resolves
    return data; // returning Promise
}

getPost()
    .then(data=>{
        console.log(data);
    })
    .catch((error)=>{
        console.log(error);
    })