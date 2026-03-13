// Daftar produk dengan gamabar
const products = [
    {id: 1, name:'beng beng',price: 2000 img: 'img/cr.jpg'},
    {id: 2, name: 'potato', price:2000, img: 'img/et.jpg'},
    {id: 3, name:'nabati',price: 2000, img: 'img/ns.jpg'},
    {id: 4, name:'teh pucuk',:price: 5000,img: 'img/sb.jpg'},
    {id: 5, name:'QITELA', price: 5000, img:'img/bk.img'},
    {id: 6, name:'chitato', price: 5000,img: 'img/bt.img'},


];

// keranjang belanja
let cart = [];

// fungsi untuk menampilkan daftar produk
function displayproduct() {
    const productscontainer = document.getElementById('products');
    products.forEach(product => {
       const productDiv = document.createElement('div');
       productDiv.classList.add('product');
       productDiv.innerHTML = `
            <img src="${product.img}" alt= "${product.name}">
            <h3>${product.name}</h3>
            <p>rp ${product.price}</p>
            <button onlick="addtocart(${product.id})"tambah ke keranjang</button>
       `;
        productscontainer.appendChild(productdiv);
    })
}

//fungsi untuk menambah produk ke keranjang belanja
function addTocart(productId) {
    const product = products.find(P => P.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
         cartItem.quantity += 1;
    } else {
        cart.push({ ...product,quantity: 1 });
    }

    updatecart();
}

// fungsi untuk menampilkan isi keranjang belanja
function updatecart() {
    const cartItemscontainer = document.getElementyById('cart-items');
    cartItemscontainer.innerHTML ='';

    let totalprice = 0;
    cart.forEach(item => {
        const listitem = document.createElement('li');
        listitem.textContent = `${item.name} x ${item.quatity} - RP ${item.price * item.quantity};`
        cartItemscontainer.appendChild(listItem);
    
        totalprice +=item.price * item.quantity;
    });
    
    document.getElementById('total-price').textContent = totalprice;
}

// fungsi untuk melakukan chekout
function checkout() {
    if (cart.length === 0) {
        alert('keranjang anda kosong.');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const payment = prompt(`total belanja anda Rp ${total}.masukkan jumlah pembayaran:`);

    if (payment >= total) {
        alert(`pembayaran berhasil! kembalian anda: Rp ${payment - total}`);
        cart = [];
        updatecart();
 } else {
     alert(`uang anda tidak mencukupi.`);
 }
}
   
// Event listener untuk tombol checkout
document.getElementById(`checkout-btn`).addEventListener(`click`, checkout);

// Tampilkan produk saat halaman dimuat
displayproduct();                                             


    
