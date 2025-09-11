const addNumbers=() =>
{
    const number=Math.ceil(Math.random()*100);
    console.log(number);
    localStorage.setItem('number',number);
}


const getNumberFromls=() =>{
    const number= localStorage.getItem('number');
    console.log('from local storage',number);
}