import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set, child } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBlNBZybDL12mUUh0lJ4Y6h1kNqV9qUIHI",
  authDomain: "myviya.firebaseapp.com",
  databaseURL: "https://myviya-default-rtdb.firebaseio.com/",
  projectId: "myviya",
  storageBucket: "myviya.firebasestorage.app",
  messagingSenderId: "722233813410",
  appId: "1:722233813410:android:ec01617820c81232fe2afb",
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, get, set, child };
