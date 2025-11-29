import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCN4DeCqoctWPnoq7vBW5HjbFuTT2h6WLM",
  authDomain: "online-store-c1275.firebaseapp.com",
  projectId: "online-store-c1275",
  storageBucket: "online-store-c1275.firebasestorage.app",
  messagingSenderId: "436155148138",
  appId: "1:436155148138:web:798009941c391e47416713",
  measurementId: "G-80WRS0EZW6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
