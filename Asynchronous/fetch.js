const URL = "https://jsonplaceholder.typicode.com/posts";

fetch(URL)
    .then((response)=>{
        if(response.ok === true)
            return response.json();
        else
            throw new Error("Something went wrong!");
    })
    .then(data=>{
        console.log(data);
    })
    .catch((error)=>{ // catch runs only if there is network error
        console.log(error);
    })