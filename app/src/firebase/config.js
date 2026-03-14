import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCfEy7AthQOwY51zDi-vtKdVp906jiSkZo",
  authDomain: "workouttracker-9f653.firebaseapp.com",
  projectId: "workouttracker-9f653",
  storageBucket: "workouttracker-9f653.firebasestorage.app",
  messagingSenderId: "502551371338",
  appId: "1:502551371338:web:fc5d677cc3e8e5996e90b3",
  measurementId: "G-Q270G7T592"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
