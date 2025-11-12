'use client';

import { useEffect } from 'react';
import { errorEmitter }from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      if (process.env.NODE_ENV === 'development') {
        // In development, we want to see the full error overlay.
        // Throwing the error here will cause Next.js to display its development error overlay.
        throw error;
      } else {
        // In production, you might want to log this to a service like Sentry or just console.error.
        console.error(error);
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);

    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, []);

  return null; // This component does not render anything.
}
