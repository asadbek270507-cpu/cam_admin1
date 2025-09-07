// src/lib/firebaseBoot.js
// Single source of truth for Firebase instances (Expo Go safe)

import { initializeApp, getApp, getApps } from "firebase/app";

// Side-effect import to ensure the Auth component registers before getAuth() is called.
// (This is harmless in web and RN and fixes the Hermes "auth not registered" race.)
import "firebase/auth";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyB9ThIDs4hNy_IUTHmIwGPYjhbS-rbmGYM",
  authDomain: "cambridge-school-e4a8f.firebaseapp.com",
  databaseURL:
    "https://cambridge-school-e4a8f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cambridge-school-e4a8f",
  storageBucket: "cambridge-school-e4a8f.appspot.com",
  messagingSenderId: "586644599616",
  appId: "1:586644599616:web:ef120c3f3448ca65a180a5",
  measurementId: "G-L6QFTR85TC",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// IMPORTANT: In Expo Go do NOT call initializeAuth() or import "firebase/auth/react-native".
export const auth = getAuth(app);
export const db = getFirestore(app);
export const func = getFunctions(app, "us-central1");

export default app;
