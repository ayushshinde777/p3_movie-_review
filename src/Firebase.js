import { initializeApp } from "firebase/app";
import {getDatabase} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDdhVnmSac1nZkVAlssROSrni_U1wR4ufw",
  authDomain: "backayush-bd4ce.firebaseapp.com",
  databaseURL: "https://backayush-bd4ce-default-rtdb.firebaseio.com",
  projectId: "backayush-bd4ce",
  storageBucket: "backayush-bd4ce.firebasestorage.app",
  messagingSenderId: "933604423839",
  appId: "1:933604423839:web:3264d2635ceb604d494aaa"
};


const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export default db;
