import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjeksIvziJDD_nILxy0s_gsU2V8Qrg10",
  authDomain: "student-hub-7dc70.firebaseapp.com",
  projectId: "student-hub-7dc70",
  storageBucket: "student-hub-7dc70.firebasestorage.app",
  messagingSenderId: "20239469332",
  appId: "1:20239469332:web:74e9d853a777e50131d001",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 Export database
export const db = getFirestore(app);
