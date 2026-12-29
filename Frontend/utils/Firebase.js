import  {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginzoro-fba6b.firebaseapp.com",
  projectId: "loginzoro-fba6b",
  storageBucket: "loginzoro-fba6b.firebasestorage.app",
  messagingSenderId: "408740543240",
  appId: "1:408740543240:web:4ca9eb2ad14f3f04904abd"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()
  export  {auth,provider}