// Objects inside Array & Nested destructuring :-

const users = [
    {user_id:1,firstName:"Vasu",gender:"male"},
    {user_id:2,firstName:"Thummar",gender:"male"},
    {user_id:3,firstName:"Deep",gender:"male"},
];

console.log(users);// [ 0:{}, 1:{}, 2:{}]

for(let user of users){
    console.log(user.firstName);
}
console.log("--------------------------");

// Nested destructuring :-

let [{firstName:var1,gender:var2},{firstName:var3}] = users;
console.log(var1); //name of index 0
console.log(var2); // gender of index 0
console.log(var3); //name of index 1