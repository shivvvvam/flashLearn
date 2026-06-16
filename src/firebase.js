import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCi0CCfOB2swuiSoChnhq-HHgO9jQc7Yp0",
  authDomain: "flashlearn-app-8a858.firebaseapp.com",
  projectId: "flashlearn-app-8a858",
  storageBucket: "flashlearn-app-8a858.firebasestorage.app",
  messagingSenderId: "89113445159",
  appId: "1:89113445159:web:49993762425e9b127ddf02",
  measurementId: "G-GWQD1XR4NV"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };