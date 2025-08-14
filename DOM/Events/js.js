
const allButtons = document.querySelectorAll('.allButtons button');

// this keyword :-
// allButtons[0].addEventListener('click',function(){
//     console.log(this); // this = button
// })
// allButtons[1].addEventListener('click',()=>{
//     console.log(this); // this = window obj
// })

// for(let button of allButtons){
//     button.addEventListener('click',function(){
//         console.log(this.textContent);
//     })   
// }

// Event object :-
for(let button of allButtons){
    button.addEventListener('click',(e)=>{
        // console.log(e.target.textContent);
        console.log(e.currentTarget);
    })   
}
