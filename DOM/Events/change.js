
const currentColor = document.querySelector('.currentColor span');
const colorBtn = document.querySelector('button');
const body = document.body;

function randomColor(){
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return `rgb(${red},${green},${blue})`;
}

colorBtn.addEventListener('click',()=>{
    body.style.background = randomColor();
    currentColor.textContent = randomColor();
})


