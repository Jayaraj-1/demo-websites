window.scrollTo({ top: 0, behavior: 'smooth' })
//.add-btn

const buttons=document.querySelectorAll(".add-btn");
console.log(buttons.length);
let cart =[];
const orderNo = document.querySelector(".ord-no");
const subBtn = document.querySelector("#btn-sub");
const preBtn = document.querySelector("#btn-bck");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".card-2");
        const name = card.querySelector("h4").textContent.trim();
    const priceText = card.querySelector("span").textContent;
    const price = Number(priceText.replace("₹","").trim());
    let item =cart.find(function(product){
        return product.name === name;
    });
    if(item) {
        item.quantity++;
    }else {
        item= {name,price,quantity:1};
        cart.push(item);
    }
    let count = 0;
    cart.forEach( function(item){
        count += item.quantity;
    });
    orderNo.textContent= count;
    const subtotal= price * item.quantity;
    console.log(item.name,item.quantity,"₹",subtotal);
  });
});

const order = document.querySelector("#order");
const list = document.querySelector("#orderItems");
const totalText = document.querySelector("#orderTotal");
const preOrderButtons = document.querySelectorAll(".btn, .btn-1");
const orderMessage = document.querySelector("#orderMessage");
function showOrder() {
  list.replaceChildren();
  let total = 0;

  cart.forEach(function (item) {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    
    const row = document.createElement("li");
    row.textContent = item.name + " × " + item.quantity + " — ₹" + subtotal;
    list.appendChild(row);
});

    subBtn.textContent = "Confirm Order";

if (cart.length === 0) {
  orderMessage.textContent = "Your cart is empty. add items for checkout";
  totalText.textContent = "";
  subBtn.disabled = true;
} else {
  orderMessage.textContent = "Check before placing order..";
  totalText.textContent = "Total: ₹" + total;
  subBtn.disabled = false;
}
  order.showModal();
}
preOrderButtons.forEach(function (button) {
  button.addEventListener("click", showOrder);
});
    
subBtn.addEventListener("click",function(){
  cart.length = 0;
  list.replaceChildren();
  name.textContent = "0";
  totalText.textContent = "";
  orderNo.textContent= 0 ;
  subBtn.disabled = true;
  orderMessage.textContent = "Demo order confirmed! No real order was placed.";
});
preBtn.addEventListener("click",function(){
    order.close();
});
