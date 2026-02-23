// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCf6VDFIMZK7mMwAmR_2bpWpcj5YGj2ZLM",
  authDomain: "innovators-hub-music-b83b3.firebaseapp.com",
  projectId: "innovators-hub-music-b83b3",
  storageBucket: "innovators-hub-music-b83b3.firebasestorage.app",
  messagingSenderId: "779655457056",
  appId: "1:779655457056:web:f155a9c4e9bcbc5a4d8f45"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)