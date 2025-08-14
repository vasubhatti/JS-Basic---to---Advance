// setInterval() :-
// console.log("script start");

// setInterval(()=>{
//     console.log(Math.floor(Math.random() * 10));
// },1000);

// console.log("script end");

// little project :-

const btn = document.querySelector('button');
const body = document.body;
function randomColor(){
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return `rgb(${red},${green},${blue})`;
}
const id = setInterval(()=>{
    body.style.background = randomColor();
},1000);
btn.addEventListener("click",()=>{
    clearInterval(id);
    btn.textContent = body.style.background;
});