import { initializeApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";
import { getStorage } from "firebase/storage";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { connectorConfig } from "@firebasegen/default-connector";

const firebaseConfig = {
  apiKey: "AIzaSyCchHNIAnjZ3L9V5Xqg_Jw04gmr0V18KjY",
  authDomain: "adhanly-48d2c.firebaseapp.com",
  projectId: "adhanly-48d2c",
  storageBucket: "adhanly-48d2c.firebasestorage.app",
  messagingSenderId: "436793189329",
  appId: "1:436793189329:web:b56af9590edc0c1dfd76f0",
  measurementId: "G-K0YQT0L6CR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const dataConnect = getDataConnect(app, connectorConfig);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
