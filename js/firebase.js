// ==========================================
// PRIMEFX FIREBASE CONNECTION
// ==========================================


// Firebase App
import { initializeApp } 
from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";


// Authentication
import { getAuth } 
from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";


// Firestore
import { getFirestore } 
from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";



// ==========================================
// FIREBASE CONFIG
// ==========================================

const firebaseConfig = {

    apiKey: "AIzaSyAUZvBlctPEznl2Ha-n3KdQg622-6nx87I",

    authDomain: "primefx-6a416.firebaseapp.com",

    projectId: "primefx-6a416",

    storageBucket: "primefx-6a416.firebasestorage.app",

    messagingSenderId: "201775147088",

    appId: "1:201775147088:web:ed0e6f348bfe1ef7ce8955"

};


// ==========================================
// INITIALIZE
// ==========================================

const app = initializeApp(firebaseConfig);


console.log("🔥 Firebase app initialized");



// ==========================================
// SERVICES
// ==========================================

const auth = getAuth(app);

const db = getFirestore(app);



console.log("🔥 Authentication ready");

console.log("🔥 Firestore ready");



// ==========================================
// EXPORT
// ==========================================

export {

    app,

    auth,

    db

};
