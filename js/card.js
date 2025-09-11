

const handleAddProducts =() =>{

    const productelement=document.getElementById('prduct');
    const quentityelement=document.getElementById('quantity');
    const product=productelement.value;
    const quentity=quentityelement.value;
    //console.log('product add',product,quentity);
     additem(product,quentity);
    displayproduct(product,quentity);

    productelement.value = '';
    quentityelement.value='';
}
const getCard=() =>
{
    const card={};


    return card;

}
const additem=(product,quantity)=>{

    const card= getCard();
    card[product]=quantity;
    console.log(card);

}
const displayproduct = (product,quentity) =>{
    const li =document. createElement('li');
    li.innerText = ` ${product}  : ${quentity}`

    // get the url
    const ul=document.getElementById('products-container');
    ul.append(li);
}



// *
