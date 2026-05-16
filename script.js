const products=[
    {name:"Laptop",price:15000},
    {name:"Speaker",price:500},
    {name:"Headphones",price:60},
    {name:"Phone",price:1200},
    {name:"Smartwatch",price:200},
    {name:"TV",price:160000}
]

const ul=document.getElementById("product_list")

function display(arr){
    arr.forEach(function(product){
        const list_item=document.createElement("li")
        list_item.textContent=product.name
        ul.appendChild(list_item)
    })
}


let all_btn=document.getElementById("all")
all_btn.addEventListener("click",function(){
    display(products)
})

let cheap_btn=document.getElementById("cheap")
cheap_btn.addEventListener("click",function(){
    let cheapProducts=products.filter(function(p){
        return p.price<1000
    })
    display(cheapProducts)
})

let expensive_btn=document.getElementById("expensive")
expensive_btn.addEventListener("click",function(){
    let expensiveProducts=products.filter(function(p){
        return p.price>1000
    })
    display(expensiveProducts)
})