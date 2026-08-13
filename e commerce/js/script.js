const PRODUCTS = [
{id:1, name:'Ficus Tree', price:1200, img:'assets/images/img 2.jpg', desc:'Indoor ficus tree for home.'},
{id:2, name:'Bonsai Tree', price:2500, img:'assets/images/img 3.jpg', desc:'Miniature bonsai tree.'},
{id:3, name:'Mango Tree', price:5000, img:'assets/images/img 4.jpg', desc:'Fruit-bearing mango tree.'}
];


function getCart(){return JSON.parse(localStorage.getItem('tree_cart')||'[]');}
function saveCart(c){localStorage.setItem('tree_cart',JSON.stringify(c)); updateCartCount();}
function addToCart(id){
const cart=getCart();
const item=cart.find(i=>i.id===id);
if(item) item.qty++; else {const p=PRODUCTS.find(x=>x.id===id); cart.push({id:p.id, name:p.name, price:p.price, qty:1});}
saveCart(cart); alert('Added to cart');
}
function updateCartCount(){const cnt=getCart().reduce((s,i)=>s+i.qty,0); document.querySelectorAll('#cart-count').forEach(el=>el.textContent=cnt);}
function renderHomeProducts(){const container=document.getElementById('product-list'); if(!container) return; container.innerHTML=PRODUCTS.map(p=>`
<div class="col-md-4"><div class="product-card"><img src="${p.img}" alt="${p.name}"><h5 class="fw-bold mt-2">${p.name}</h5><p>${p.desc}</p><p class="fw-bold">₹${p.price}</p><button class="btn btn-accent" onclick="addToCart(${p.id})">Add to Cart</button></div></div>`).join('');}


window.addEventListener('DOMContentLoaded',()=>{updateCartCount(); renderHomeProducts();});