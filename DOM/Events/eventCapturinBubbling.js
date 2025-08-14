
const grandParent = document.querySelector('.grandParent');
const parent = document.querySelector('.parent');
const child = document.querySelector('.child');


// child.addEventListener('click',()=>{
//     console.log('captured child.');
// },true);
// parent.addEventListener('click',()=>{
//     console.log('captured parent.');
// },true);
// grandParent.addEventListener('click',()=>{
//     console.log('captured grandParent.');
// },true);



// child.addEventListener('click',()=>{
//     console.log('bubling child.');
// });
// parent.addEventListener('click',()=>{
//     console.log('bubling parent.');
// });
// grandParent.addEventListener('click',()=>{
//     console.log('bubling grandParent.');
// });

/* EVENT DELEGATION */
grandParent.addEventListener('click',(e)=>{
    console.log(e.target);
});