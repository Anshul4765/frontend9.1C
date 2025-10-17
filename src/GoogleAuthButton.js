import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, db } from "./FirebaseConfig";
import { setDoc, doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function GoogleAuthButton({ label }) {
  const navigate = useNavigate();

  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // check if user already exists in Firestore
      const userRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(userRef);

      if (!docSnap.exists()) {
        // if new user, save basic info
        await setDoc(userRef, {
          name: user.displayName || "",
          email: user.email
        });
      }

      navigate("/");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <button className="google-btn" onClick={handleGoogleAuth}>
      {label}
    </button>
  );
}

export default GoogleAuthButton;