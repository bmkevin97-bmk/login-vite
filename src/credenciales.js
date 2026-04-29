// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD203OsiZ-GarD-qaefDV1k8R79U3vgVkI",
  authDomain: "login-react-27.firebaseapp.com",
  projectId: "login-react-27",
  storageBucket: "login-react-27.firebasestorage.app",
  messagingSenderId: "707060451352",
  appId: "1:707060451352:web:7c7e4dbfad774723a49b6d"
};

// Initialize Firebase
const appFirebase = initializeApp(firebaseConfig);
export default appFirebase;