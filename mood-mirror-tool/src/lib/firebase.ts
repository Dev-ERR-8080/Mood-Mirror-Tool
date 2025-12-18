// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔥 Replace with your Firebase credentials from the Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyB50fm6pE_zdj0YDM92jNLMNPvetvf0heI",
    authDomain: "mood-mirror-9e757.firebaseapp.com",
    projectId: "mood-mirror-9e757",
    storageBucket: "mood-mirror-9e757.firebasestorage.app",
    messagingSenderId: "1023987047733",
    appId: "1:1023987047733:web:c32e446ecaed0ac0dcc07c",
    measurementId: "G-L2JG8SW1FH"
    };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
