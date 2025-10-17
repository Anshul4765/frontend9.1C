import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyANLGnKYtqmpKVFh9QlEMxKX0NFPPLW3VI",
  authDomain: "task7p-3c93f.firebaseapp.com",
  projectId: "task7p-3c93f",
  storageBucket: "task7p-3c93f.firebasestorage.app",
  messagingSenderId: "239461469169",
  appId: "1:239461469169:web:06b0635cc27e133d76d250",
  measurementId: "G-S74FHRGKR1"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
