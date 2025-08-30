

const quantityspan = document.querySelectorAll(".quantity")
const itemPrice = document.querySelectorAll(".itemPrice")
const discount = document.querySelectorAll(".discount")

document.querySelectorAll('.increase').forEach((btn,index)=>{

    btn.addEventListener('click',()=>{
        let quantity = Number(quantityspan[index].textContent)
        quantity++;
        quantityspan[index].textContent = quantity
        if(quantity>1){
            discount[index].textContent = '₹ 200';
        }
        quantityspan.textContent = quantity;
    })
}
)

document.querySelectorAll('.decrease').forEach((btn,index)=>{
    
    btn.addEventListener('click',()=>{
        let quantity = Number(quantityspan[index].textContent)
        quantity--;
        quantityspan[index].textContent = quantity
        
        if(quantity<2){
            discount[index].textContent = '₹ 0';
        }
        if(quantity<1){
            quantityspan[index].textContent = 1
        }
        quantityspan.textContent = quantity;
    })
}
)
