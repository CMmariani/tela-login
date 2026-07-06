import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDln49BhsoJeyAQ1vQ7bRsv6dfp4_ynMlQ",
  authDomain: "atividade-react-943b9.firebaseapp.com",
  projectId: "atividade-react-943b9",
  storageBucket: "atividade-react-943b9.firebasestorage.app",
  messagingSenderId: "356782307995",
  appId: "1:356782307995:web:dd949bccf30fe2ae27e43e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);