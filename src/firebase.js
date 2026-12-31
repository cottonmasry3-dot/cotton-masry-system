import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-D7ZPhM7wMv2r2Avpw6j2l1CsJmVa3GY",
  authDomain: "cottonmasry-4c28c.firebaseapp.com",
  projectId: "cottonmasry-4c28c",
  storageBucket: "cottonmasry-4c28c.firebasestorage.app",
  messagingSenderId: "524887916409",
  appId: "1:524887916409:web:5a90f87d37bf9619bd39a8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
