// انسخ هذا الملف إلى firebase-config.js أو عدّل القيم مباشرة هنا من Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCn6dnPZ8OlDib8aj7VKDGHeK-6DXwUTrU",
    authDomain: "fleetpro-d89f1.firebaseapp.com",
    projectId: "fleetpro-d89f1",
    storageBucket: "fleetpro-d89f1.firebasestorage.app",
    messagingSenderId: "325771496326",
    appId: "1:325771496326:web:e2edc07a0ade28dc287a07",
    measurementId: "G-WBK6DE343W"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

try {
  db.enablePersistence({ synchronizeTabs: true });
} catch (e) {
  console.warn('Offline persistence:', e.message);
}
