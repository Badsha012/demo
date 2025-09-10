console.log(1);
console.log(2);
fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(data =>console.log(data));
console.log(4);
console.log(5);
// function callThree(){
//     console.log(3);
// }