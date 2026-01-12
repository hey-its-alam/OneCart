import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "loginonecart-895c2.firebaseapp.com",
  projectId: "loginonecart-895c2",
  storageBucket: "loginonecart-895c2.firebasestorage.app",
  messagingSenderId: "151975231851",
  appId: "1:151975231851:web:a3b53747c05e17ba9e4c2e"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const provider= new GoogleAuthProvider();

export {auth,provider};