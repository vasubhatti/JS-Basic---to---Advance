// // getAttribute and setAttribute :-
// const link = document.querySelector('.nav-item a');
// link.setAttribute('class','test');
// console.log(link.getAttribute('class'));

// // querySelectorAll() :-
// const li = document.querySelectorAll('.nav-item');
// console.log(li);

// // loop :-
// // you can not aplly forEach loop directly 

// // for(let i = 0; i<li.length;i++){
// //     console.log(li[i]);
// // }
// for(let item of li){
//     console.log(item);
// }

// const root = document.getRootNode();
// const html = root.childNodes;
// const head = document.querySelector('head');
// // console.log(head.childNodes);
// console.log(head.children);

// // create element :-
// const heading = document.createElement('h3');
// heading.textContent = " Created Element";
// heading.style.display = 'inline';
// const logo = document.querySelector('.logo');
// logo.append(heading);

// ToDo :-