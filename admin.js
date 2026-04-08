import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = { apiKey: "AIzaSyA5q201e1mtrgb_NtppkBGHpCuOsE4F9ig",
  authDomain: "shop-3245d.firebaseapp.com",
  projectId: "shop-3245d",
  storageBucket: "shop-3245d.appspot.com",
  messagingSenderId: "769024337962",
  appId: "1:769024337962:web:3ba744e15ba290c456fb53" 
         };
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

const saveBtn = document.getElementById('saveBtn');

// إضافة منتج جديد
saveBtn.addEventListener('click', async () => {
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const category = document.getElementById('pCat').value;
    const imageFile = document.getElementById('pImage').files[0];

    if(!imageFile) return alert("Please select an image");

    // 1. رفع الصورة
    const storageRef = ref(storage, 'products/' + imageFile.name);
    await uploadBytes(storageRef, imageFile);
    const imageUrl = await getDownloadURL(storageRef);

    // 2. حفظ البيانات في Firestore
    await addDoc(collection(db, "products"), {
        name, price, category, image: imageUrl
    });

    alert("Product Added!");
    document.getElementById('addModal').style.display='none';
});

// عرض المنتجات وحذفها
onSnapshot(collection(db, "products"), (snapshot) => {
    const tableBody = document.getElementById('admin-product-table');
    tableBody.innerHTML = '';
    snapshot.forEach((snapshotDoc) => {
        const p = snapshotDoc.data();
        tableBody.innerHTML += `
            <tr>
                <td><img src="${p.image}" width="50"></td>
                <td>${p.name}</td>
                <td>$${p.price}</td>
                <td>${p.category}</td>
                <td>
                    <button onclick="deleteProduct('${snapshotDoc.id}')" style="background:red; color:white; border:none; padding:5px;">Delete</button>
                </td>
            </tr>
        `;
    });
});

window.deleteProduct = async (id) => {
    if(confirm("Are you sure?")) {
        await deleteDoc(doc(db, "products", id));
    }
};

