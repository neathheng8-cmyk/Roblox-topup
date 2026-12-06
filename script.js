// Dog_man Gaming Store - front-end demo.
// Replace sample prices and connect a secure backend before accepting real orders.
const packages = [
  // Set stock to 0 when this package is sold out.
  {id:"p1", amount:"80 Robux", price:1.20, stock:10, note:"Starter pack"},
  {id:"p2", amount:"160 Robux", price:2.30, stock:0, note:"Popular choice", popular:true},
  {id:"p3", amount:"400 Robux", price:5.50, stock:8, note:"Value pack"},
  {id:"p4", amount:"800 Robux", price:10.50, stock:5, note:"Big pack"},
  {id:"p5", amount:"1,700 Robux", price:21.00, stock:0, note:"Mega pack"},
  {id:"p6", amount:"4,500 Robux", price:52.00, stock:2, note:"Ultimate pack"}
];
let selected = null;
let lastOrder = null;
const money = n => "$" + n.toFixed(2);
const grid = document.getElementById("packageGrid");
packages.forEach(p => {
  const card = document.createElement("article");
  card.className = "package";
  const soldOut = p.stock <= 0;
  card.classList.toggle("sold-out", soldOut);
  card.innerHTML = `${p.popular ? '<span class="popular">POPULAR</span>' : ''}${soldOut ? '<span class="sold-out-label">OUT OF STOCK</span>' : ''}<div class="unit">ROBLOX PACKAGE</div><div class="robux">💎 ${p.amount}</div><div class="unit">${p.note}</div><div class="price">${money(p.price)}</div><div class="stock-label">${soldOut ? 'Currently unavailable' : `In stock: ${p.stock}`}</div><button class="btn ${soldOut ? 'stock-disabled' : 'secondary'} choose" type="button" ${soldOut ? 'disabled aria-disabled="true"' : ''}>${soldOut ? 'Out of stock' : 'Choose package →'}</button>`;
  if (!soldOut) card.querySelector("button").addEventListener("click", () => choosePackage(p));
  grid.appendChild(card);
});
function choosePackage(p){
  selected = p;
  document.getElementById("selectedPackage").value = p.amount;
  document.getElementById("totalPrice").textContent = money(p.price);
  document.getElementById("order").scrollIntoView({behavior:"smooth"});
}
function makeId(){return "DGM-" + Math.random().toString(36).slice(2,8).toUpperCase();}
document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  if(!selected){alert("Please choose a Robux package first.");return;}
  if(selected.stock <= 0){alert("Sorry, this Robux package is out of stock.");return;}
  const order = {
    id:makeId(), package:selected.amount, price:money(selected.price),
    username:document.getElementById("username").value.trim(),
    contact:document.getElementById("contact").value.trim(),
    notes:document.getElementById("notes").value.trim(),
    status:"Pending payment review", createdAt:new Date().toLocaleString()
  };
  // Demo-only local storage: orders are stored only in this browser/device.
  const orders = JSON.parse(localStorage.getItem("dgm_orders") || "[]");
  orders.push(order); localStorage.setItem("dgm_orders",JSON.stringify(orders));
  lastOrder = order;
  document.getElementById("successBox").classList.remove("hidden");
  document.getElementById("successBox").innerHTML = `<b>Order created: ${order.id}</b><br>Package: ${order.package}<br>Username: ${escapeHtml(order.username)}<br>Total: ${order.price}<br>Status: ${order.status}<br><small>Save this order number. This demo does not send the order to the store owner.</small>`;
  document.getElementById("copyOrder").disabled = false;
  document.getElementById("copyOrder").dataset.order = JSON.stringify(order);
  document.getElementById("successBox").scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("copyOrder").addEventListener("click", async () => {
  if(!lastOrder)return;
  const o=lastOrder;
  const text=`Dog_man Gaming Store\nOrder: ${o.id}\nPackage: ${o.package}\nUsername: ${o.username}\nTotal: ${o.price}\nStatus: ${o.status}`;
  try{await navigator.clipboard.writeText(text);alert("Order details copied.");}catch{alert(text);}
});
document.getElementById("trackForm").addEventListener("submit", e => {
  e.preventDefault();
  const id=document.getElementById("trackId").value.trim().toUpperCase();
  const orders=JSON.parse(localStorage.getItem("dgm_orders")||"[]");
  const order=orders.find(o=>o.id===id);
  const result=document.getElementById("trackResult");
  result.classList.remove("hidden");
  result.innerHTML=order?`<b>${order.id}</b><br>Package: ${escapeHtml(order.package)}<br>Username: ${escapeHtml(order.username)}<br>Status: <b>${escapeHtml(order.status)}</b><br><small>Created: ${escapeHtml(order.createdAt)}</small>`:"Order not found on this device. This demo stores orders locally; a shared database is required for real tracking.";
});
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("year").textContent=new Date().getFullYear();
