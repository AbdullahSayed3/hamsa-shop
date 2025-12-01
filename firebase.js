// Firebase setup placeholder
console.log("Firebase Connected Placeholder");
// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCn8ImA_N-ExZynBGx4TaWg5YlaKo6fLXg",
  authDomain: "hamsa-shop-b17d1.firebaseapp.com",
  projectId: "hamsa-shop-b17d1",
  storageBucket: "hamsa-shop-b17d1.firebasestorage.app",
  messagingSenderId: "1078613120354",
  appId: "1:1078613120354:web:db8ac54be4e97eb44e883b",
  measurementId: "G-X2B6KN2FZS",
};

// Init Firebase
firebase.initializeApp(firebaseConfig);

// Firestore
const db = firebase.firestore();

// Storage
const storage = firebase.storage();
console.log("Firebase Initialized");
