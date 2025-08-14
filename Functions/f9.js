// rest parameters :-

function values (a,b,...c){
    console.log(`a is ${a}`);
    console.log(`b is ${b}`);
    console.log(`c is `,c);
}
values(1,2,3,4,5,6,7);

const addAll = (...numbers)=> {
    // console.log(numbers);
    // console.log(Array.isArray(numbers));
    let total = 0;
    for(let number of numbers){
        total = total + number;
    }
    return total;
}
const ans = addAll(1,2,3,4,5);
console.log(ans);