const addNumbers=() =>
{
    const number=Math.ceil(Math.random()*100);
    console.log(number);
    localStorage.setItem('number',number);
}
 const setObject= () => {
    const customer={name:'Badsha', produc:10, price: 2000}
    const customerJSON = JSON.stringify(customer);
    localStorage.setItem('customer',customerJSON);
 }

const getNumberFromls=() =>{
    const number= localStorage.getItem('number');
    console.log('from local storage',number);
}

const  readobject=() =>
{
    const customerJSON = localStorage.getItem('customer');

    const customer= JSON.parse(customerJSON);
    console.log( customer.name);
}