// Feature: Queue estimator
// Owner: 2415830
// Only this file talks to Firestore for the queue estimator.

import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// Vendor sets how many minutes one order takes.
export const setPrepMinutes = (vendorId, prepMinutes) =>
  updateDoc(doc(db, 'vendors', vendorId), { prepMinutes })

// Vendor dashboard keeps the number of active orders up to date.
export const setQueueLength = (vendorId, queueLength) =>
  updateDoc(doc(db, 'vendors', vendorId), { queueLength })
