const WHATSAPP_NUMBER="254102525574";
let PRODUCTS=[];
const money=n=>"KSh "+Number(n).toLocaleString("en-KE");
const getCart=()=>JSON.parse(localStorage.getItem("kamauCart")||"[]");
const saveCart=c=>{localStorage.setItem("kamauCart",JSON.stringify(c));updateCartCount();renderCart();};
const updateCartCount=()=>{const el=document.getElementById("cartCount");if(el)el.textContent=getCart().reduce((s,x)=>s+x.qty,0);};
const discountInfo=p=>p.originalPrice>p.sellingPrice?{amount:p.originalPrice-p.sellingPrice,pct:Math.round((p.originalPrice-p.sellingPrice)/p.originalPrice*100)}:null;
function productCard(p){
 const d=discountInfo(p);
 return `<article class="product-card"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name} product photo placeholder"><div class="product-info"><div class="category">${p.category}</div><div class="product-name">${p.name}</div><div><span class="price">${money(p.sellingPrice)}</span>${d?`<span class="old-price">${money(p.originalPrice)}</span><span class="discount">${d.pct}% OFF</span>`:""}</div><div class="review-line">☆☆☆☆☆ &nbsp; No reviews yet</div></div></a><div class="product-info" style="padding-top:0"><div class="card-actions"><a class="small-btn secondary" href="product.html?id=${p.id}">Details</a><button class="small-btn primary" onclick="addToCart(${p.id})">Add to cart</button></div></div></article>`;
}
function addToCart(id,variant="Standard",qty=1){const cart=getCart();const item=cart.find(x=>x.id===id&&x.variant===variant);if(item)item.qty+=qty;else cart.push({id,variant,qty});saveCart(cart);alert("Added to your cart.");}
function changeQty(id,variant,delta){let c=getCart();const x=c.find(i=>i.id===id&&i.variant===variant);if(x)x.qty+=delta;c=c.filter(i=>i.qty>0);saveCart(c);}
function removeCartItem(id,variant){saveCart(getCart().filter(x=>!(x.id===id&&x.variant===variant)));}
function renderCart(){
 const box=document.getElementById("cartContents");if(!box||!PRODUCTS.length)return;
 const cart=getCart();if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty. Browse the collection and add something you like.</p>';return;}
 let total=0;const rows=cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);if(!p)return "";total+=p.sellingPrice*x.qty;return `<div class="cart-row"><div><b>${p.name}</b><div class="muted">${x.variant} · ${money(p.sellingPrice)} each</div></div><div class="qty-controls"><button onclick="changeQty(${p.id},'${x.variant}',-1)">−</button>${x.qty}<button onclick="changeQty(${p.id},'${x.variant}',1)">+</button><button onclick="removeCartItem(${p.id},'${x.variant}')">Remove</button></div><b>${money(p.sellingPrice*x.qty)}</b></div>`}).join("");
 box.innerHTML=rows+`<div class="cart-total"><span>Items subtotal</span><span>${money(total)}</span></div><p class="notice">Delivery charges are not included. They will be confirmed with you on WhatsApp.</p><button class="checkout-btn" onclick="checkout()">Continue to WhatsApp order →</button>`;
}
function checkout(){
 const cart=getCart();if(!cart.length)return;
 const lines=cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return p?`• ${p.name} (${x.variant}) × ${x.qty} = ${money(p.sellingPrice*x.qty)}`:""}).filter(Boolean);
 const subtotal=cart.reduce((s,x)=>{const p=PRODUCTS.find(p=>p.id===x.id);return s+(p?p.sellingPrice*x.qty:0)},0);
 const details=prompt("Enter your full name, phone number, county and town/area. You can add estate/street and delivery preference too:");
 if(!details)return;
 const msg=`Hello Kamau Shop! I would like to place this order:\n\n${lines.join("\n")}\n\nItems subtotal: ${money(subtotal)}\n\nCustomer and delivery details:\n${details}\n\nPlease confirm product availability, delivery fee, final total and safe payment instructions before I pay.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
}
async function initShop(){
 const res=await fetch("products.json");PRODUCTS=await res.json();updateCartCount();
 const grid=document.getElementById("productGrid");
 if(grid){
  let filter="All",query="";
  const draw=()=>{const items=PRODUCTS.filter(p=>(filter==="All"||p.category===filter)&&p.name.toLowerCase().includes(query));grid.innerHTML=items.map(productCard).join("");document.getElementById("resultCount").textContent=`${items.length} products`;};
  document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;draw();}));
  document.querySelectorAll(".nav [data-category]").forEach(a=>a.addEventListener("click",()=>{filter=a.dataset.category;document.querySelectorAll("[data-filter]").forEach(x=>{x.classList.toggle("active",x.dataset.filter===filter)});draw();}));
  document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.getElementById("searchInput").value.trim().toLowerCase();draw();document.getElementById("products").scrollIntoView();});
  document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();draw();});
  draw();renderCart();
 }
 const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
}
document.addEventListener("DOMContentLoaded",()=>initShop().catch(e=>console.error("Kamau Shop could not load products",e)));