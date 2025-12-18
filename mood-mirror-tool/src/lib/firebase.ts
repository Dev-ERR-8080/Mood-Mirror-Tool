// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { env } from "process";

// 🔥 Replace with your Firebase credentials from the Firebase Console
const firebaseConfig = env.FIREBASE_CONFIG
  ? JSON.parse(env.FIREBASE_CONFIG)
  : {
      apiKey: "apiKey",
      authDomain: "authDomain",
      projectId: "projectId",
      storageBucket: "storageBucket",
      messagingSenderId: "messagingSenderId",
      appId: "appId",
      measurementId: "measurementId",
    };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
