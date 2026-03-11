let prodactsSection = document.querySelector(
  ".Prodact_Section_Cards_Container",
);

let table = document.querySelector("table tbody");

let cartValue = document.getElementById("Cart_Value");

let cartTotal = document.getElementById("cart_total");

let prodacts = [
  {
    brand: "Nike",
    price: 250,
    qty: 1,
    image:
      "https://cdn-images.farfetch-contents.com/21/54/29/78/21542978_51590537_600.jpg",
  },
  {
    brand: "adidas",
    price: 300,
    qty: 1,
    image:
      "https://activ.eg/cdn/shop/files/adidas-chaussures-everyset-trainer-id4989-noir-0000302367603_1.webp?v=1742202682&width=1536",
  },
  {
    brand: "puma",
    price: 150,
    qty: 1,
    image:
      "https://cdn-images.farfetch-contents.com/24/33/40/04/24334004_54301980_600.jpg",
  },
];

let cart = [];

let showProdects = () => {
  prodacts.forEach((el, index) => {
    prodactsSection.innerHTML += `
    <div class="Card d-flex flex-column align-items-center gap-3 bg-body rounded-2 shadow pb-3">
        <img src=${el.image} alt="" class="rounded-2">
        <h2>${el.brand}</h2>
        <h3>Price : ${el.price} LE</h3>
        <button onclick="addTocart(${index})" class="btn btn-success w-75">ADD TO <i class="fa-solid fa-cart-arrow-down "></i></button>
    </div>
    `;
  });
};

showProdects();

let isOpen = true;
let openCart = () => {
  if (isOpen == true) {
    document.getElementById("open").style.width = "300px";
    isOpen = false;
  } else {
    document.getElementById("open").style.width = "0";
    isOpen = true;
  }
};

let showCart = () => {
  table.innerHTML = "";
  let total = 0;
  cart.forEach((el, index) => {
    table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${el.brand}</td>
            <td>${el.price}</td>
            <td class="d-flex justify-content-between align-items-center"><i onclick="decreaseQty(${index})" class="fa-solid fa-minus bg-danger rounded-2"></i> ${el.qty} <i onclick="increaseQty(${index})" class="fa-solid fa-plus bg-success rounded-2"></i></td>
            <td>${el.qty * el.price}</td>
        </tr>
    `;
    total += el.qty * el.price;
  });
  cartValue.innerText = cart.length;
  cartTotal.innerText = total;
};

let addTocart = (index) => {
  if (prodacts[index].flag == true) {
    increaseQty(index);
    return;
  }
  cart.push(prodacts[index]);
  prodacts[index].flag = true;
  showCart();
};

let increaseQty = (index) => {
  cart[index].qty++;
  showCart();
};

let decreaseQty = (index) => {
  if (cart[index].qty == 1) {
    cart[index].flag = false ;
    cart.splice(index , 1);
    console.log(prodacts);
  } else {
    cart[index].qty--;
  }
  showCart();
};
