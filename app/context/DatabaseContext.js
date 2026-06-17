// app/context/DatabaseContext.js
import React, { createContext, useState, useEffect } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';

// 🔑 Replace this object with your actual Firebase Console Credentials
const firebaseConfig = {
  apiKey: "AIzaSyAA9uFTLmrQFjuvbfNkX3542-MWPbo_fZ4",
  authDomain: "hotel-booking-ai-app.firebaseapp.com",
  projectId: "hotel-booking-ai-app",
  storageBucket: "hotel-booking-ai-app.firebasestorage.app",
  messagingSenderId: "60441946067",
  appId: "1:60441946067:web:8c529450ec3f738ff47126",
  measurementId: "G-R9RHH3MTEQ"
};

// Initialize Firebase App safely for Expo Hot-Reloading
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export const DatabaseSyncContext = createContext(null);

export function DatabaseProvider({ children }) {
  const [syncedBookings, setSyncedBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // ☁️ LIVE STREAM RECEIVER: Listening to real-time cloud changes from Firestore
  useEffect(() => {
    const bookingsRef = collection(db, 'bookings');
    const q = query(bookingsRef, orderBy('serverTimestamp', 'desc'));

    // Real-time snapshot pipeline listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const liveData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSyncedBookings(liveData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Streaming Error: ", error);
      setLoading(false);
    });

    return () => unsubscribe(); // Detach stream on unmount
  }, []);

  // 🚀 CLOUD COMMIT PIPELINE: Pushing new documents directly to global network
  const insertNewBookingIntoCloud = async (bookingPayload) => {
    try {
      const bookingsRef = collection(db, 'bookings');
      await addDoc(bookingsRef, {
        ...bookingPayload,
        serverTimestamp: new Date().getTime() // Database sorting index
      });
    } catch (error) {
      console.error("Error committing to live database: ", error);
      throw error;
    }
  };

  return (
    <DatabaseSyncContext.Provider value={{ syncedBookings, insertNewBookingIntoCloud, loading }}>
      {children}
    </DatabaseSyncContext.Provider>
  );
}