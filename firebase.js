import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBPAPMBaCuKAeX8Vln-h1p8fQ-XElcBZy8",
  authDomain: "miniprojectcse-28879.firebaseapp.com",
  projectId: "miniprojectcse-28879",
  storageBucket: "miniprojectcse-28879.firebasestorage.app",
  messagingSenderId: "255858737615",
  appId: "1:255858737615:web:03142d87231f1ef2ad12ba"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export {
    db,
    auth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp
};