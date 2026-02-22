// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from 'firebase/firestore'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCy5Ll0gBv3v9U-Bpd4ayjkvesO9jINeeY",
    authDomain: "fir-course-17cd2.firebaseapp.com",
    projectId: "fir-course-17cd2",
    storageBucket: "fir-course-17cd2.firebasestorage.app",
    messagingSenderId: "906377026957",
    appId: "1:906377026957:web:b3301c2646a5f5c06ab1c4",
    measurementId: "G-0BVM2BFS3E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app)