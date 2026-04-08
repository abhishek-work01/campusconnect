// Import core Firebase tool
import { initializeApp } from "firebase/app";
// Import Database tool
import { getFirestore } from "firebase/firestore"; 
// Import Authentication tools (NEW)
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your specific connection keys
const firebaseConfig = {
  apiKey: "AIzaSyC50nFujo0KFGTnIn-eVV1wnlhruUtDqug",
  authDomain: "campus-sutra-connect.firebaseapp.com",
  projectId: "campus-sutra-connect",
  storageBucket: "campus-sutra-connect.firebasestorage.app",
  messagingSenderId: "611396839573",
  appId: "1:611396839573:web:05d7b6c0189db5dfe0939c"
};

const app = initializeApp(firebaseConfig);

// Turn on database and export
export const db = getFirestore(app);

// Turn on Authentication and export (NEW)
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();