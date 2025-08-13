import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyCkTU3X0z7yfD2gbiiF5V58AoXCrNkpbhQ",
  authDomain: "chat-dd5d4.firebaseapp.com",
  databaseURL: "https://chat-dd5d4-default-rtdb.firebaseio.com",
  projectId: "chat-dd5d4",
  storageBucket: "chat-dd5d4.firebasestorage.app",
  messagingSenderId: "849469685425",
  appId: "1:849469685425:web:593ec649c3504470caec90",
  measurementId: "G-CX1MTN6ECS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);  

