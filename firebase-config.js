// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCESGv7NIs4Ow7iGA6jQQdZkEcCuMYy81Y",
  authDomain: "form-input-nilai-mahasiwa.firebaseapp.com",
  projectId: "form-input-nilai-mahasiwa",
  storageBucket: "form-input-nilai-mahasiwa.firebasestorage.app",
  messagingSenderId: "238775752207",
  appId: "1:238775752207:web:bad6186b48e4bc2b8db57a",
  measurementId: "G-XBGMBNY7Z3"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firestore
export const db = getFirestore(app);
