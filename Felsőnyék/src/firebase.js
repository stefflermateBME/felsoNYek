import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDd6FaARy...stb",
  authDomain: "felsonyek-d7512.firebaseapp.com",
  projectId: "felsonyek-d7512",
  storageBucket: "felsonyek-d7512.appspot.com",
  messagingSenderId: "176909979743",
  appId: "1:176909979743:web:231e485ed00be39eaf0bea",
  measurementId: "G-NK182S6912"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export { app, analytics };
