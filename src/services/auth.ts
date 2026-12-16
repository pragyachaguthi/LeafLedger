
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";

import { auth, db } from "./firebase";
import type { User } from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

// GOOGLE PROVIDER
const googleProvider = new GoogleAuthProvider();

// REGISTER WITH EMAIL
export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(result.user, {
    displayName: name,
  });

  await setDoc(doc(db, "users", result.user.uid), {
    name,
    email,
    createdAt: serverTimestamp(),
    provider: "email",
  });

  return result.user;
};

// LOGIN WITH EMAIL
export const loginUser = async (
  email: string,
  password: string
) => {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return result.user;
};

// LOGIN WITH GOOGLE
export const loginWithGoogle = async () => {
  const result = await signInWithPopup(
    auth,
    googleProvider
  );

  const user = result.user;

  await setDoc(
    doc(db, "users", user.uid),
    {
      name: user.displayName || "",
      email: user.email || "",
      photoURL: user.photoURL || "",
      provider: "google",
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return user;
};

// RESET PASSWORD
export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};

// LOGOUT
export const logoutUser = async () => {
  await signOut(auth);
};

// LISTEN TO AUTH CHANGES
export const listenToAuthChanges = (
  callback: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};
