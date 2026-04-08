import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { getStorage, ref, uploadBytes, getDownloadURL } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5q201e1mtrgb_NtppkBGHpCuOsE4F9ig",
  authDomain: "shop-3245d.firebaseapp.com",
  projectId: "shop-3245d",
  storageBucket: "shop-3245d.appspot.com",
  messagingSenderId: "769024337962",
  appId: "1:769024337962:web:3ba744e15ba290c456fb53"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

const productsList = document.getElementById('products-list');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// جلب المنتجات في الوقت الفعلي
onSnapshot(collection(db, "products"), (snapshot) => {
    productsList.innerHTML = '';
    snapshot.forEach((doc) => {
        const product = doc.data();
        productsList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>$${product.price}</p>
                    <button class="add-btn" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
                </div>
            </div>
        `;
    });
});

// وظيفة السلة
window.addToCart = (name, price) => {
    cart.push({name, price});
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cart-count').innerText = cart.length;
    alert(`${name} added to cart!`);
};