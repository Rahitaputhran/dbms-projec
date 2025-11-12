'use client';

import { EventEmitter } from 'events';

// This is a global event emitter for the whole app.
// It's used to decouple event sources from event listeners.
export const errorEmitter = new EventEmitter();
