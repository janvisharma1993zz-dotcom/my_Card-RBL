import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAysUKwrgluDMNwmZt_53ugjAWiq5nDvi0",
  authDomain: "trustpiltblog.firebaseapp.com",
  projectId: "trustpiltblog",
  storageBucket: "trustpiltblog.firebasestorage.app",
  messagingSenderId: "853861374278",
  appId: "1:853861374278:web:736125f84a87be76962d47",
  measurementId: "G-JE2487HN14"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };
