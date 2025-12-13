'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, serverTimestamp } from 'firebase/firestore';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (getApps().length > 0) {
    return getSdks(getApp());
  }

  // A more robust check for config availability.
  const isConfigAvailable = firebaseConfig && firebaseConfig.projectId;

  if (!isConfigAvailable) {
    throw new Error('Firebase config is not available.');
  }

  const app = initializeApp(firebaseConfig);

  // This is a placeholder for using emulators.
  // In a real-world scenario, you'd use environment variables to toggle this.
  const useEmulators = process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATOR === 'true';

  if (useEmulators) {
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    // It's important to check if you're in a browser environment
    // before connecting to emulators, as this code can also run on the server.
    if (typeof window !== 'undefined') {
        connectAuthEmulator(auth, 'http://127.0.0.1:9099');
        connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
    }
    return { firebaseApp: app, auth, firestore };
  }
  
  return getSdks(app);
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
export { serverTimestamp };
