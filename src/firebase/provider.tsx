'use client';

import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import React, { createContext, useContext } from 'react';

// Define the shape of the context data
interface FirebaseContextType {
  // We will add firebase instances here later (auth, firestore, etc.)
}

// Create the context with a default value
const FirebaseContext = createContext<FirebaseContextType | null>(null);

// Create a provider component
export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

  const value = {
    // We will pass down firebase instances here
  };

  return (
    <FirebaseContext.Provider value={value}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  );
};

// Create a custom hook to use the Firebase context
export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === null) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
