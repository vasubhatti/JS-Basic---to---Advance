// optional chaining is useful for nested object where some property is not exist now but it will be
// using '?.' we can avoid error and set it as undefined

const user = {
    firstName: 'vasu',
    // address: {houseNumber : '1234'}
}

console.log(user?.firstName);
console.log(user?.address?.houseNumber);