// Importar Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeFirestore } from "firebase/firestore";
import { getReactNativePersistence } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAAdUoLttr4B1UeJfpa6Gw9eqbk3LkHcvY",
  authDomain: "pueblas-pass.firebaseapp.com",
  projectId: "pueblas-pass",
  storageBucket: "pueblas-pass.firebasestorage.app",
  messagingSenderId: "697864026646",
  appId: "1:697864026646:web:0d7924b7ba8d9ea57f1337"
};

const app = initializeApp(firebaseConfig);


const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

export { db };