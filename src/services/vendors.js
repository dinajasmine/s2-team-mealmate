// Feature: Availability · owner 2410946
// Provides Firestore functions for updating opening hours and sold-out status

import { collection, doc, onSnapshot, writeBatch, query, where, addDoc, setDoc, updateDoc,
   deleteDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Listen to approved vendors only
// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
  // TODO 2: const q = query(collection(db, 'vendors'), where(...))  approved must be true
  const q = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}
 
// Listen to one vendor
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}
 
// Listen to a vendor's menu with dietary tag filtering
// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, selectedTags, onData, onError) {
  const menuRef = collection(db, 'vendors', vendorId, 'menu')

  // Only apply the filter when at least one tag is selected.
  const menuQuery = selectedTags.length > 0
    ? query(
        menuRef,
        where('tags', 'array-contains-any', selectedTags)
      )
    : menuRef

  // TODO 1: copy subscribeToVendors, but listen to collection(db, 'vendors', vendorId, 'menu')
  // Hint: map each doc to ({ id: d.id, vendorId, ...d.data() }) so the cart knows the vendor.
  return onSnapshot(
    // collection(db, 'vendors', vendorId, 'menu'),
    menuQuery,
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data(), }))),
    onError,
  )
}

// Lets the vendor dashboard retrieve all menu items, without applying the student's selected dietary filters
export function subscribeToAllMenu(vendorId, onData, onError) {
  const menuRef = collection(db, 'vendors', vendorId, 'menu')

  return onSnapshot(
    menuRef,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        }))
      ),
    onError
  )
}

// Listen to the current user's shop application
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}
 
// Listen to applications waiting for admin approval
export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}
 
// Submit a new vendor application
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name, location, openHours, isOpen: false,
    approved: false, ownerUid: user.uid, createdAt: serverTimestamp(),
  })
}

// Approve the stall AND make its owner a vendor: both or neither
export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

// Update whether a vendor's shop is open
export const setVendorOpen = (vendorId, isOpen) => updateDoc(doc(db, 'vendors', 
vendorId), { isOpen })

// Feature: Availability · owner 2410946
// Update the vendor's opening hours
export const setVendorOpenHours = (vendorId, openHours) =>
  updateDoc(doc(db, 'vendors', vendorId), { openHours })
 
// Add a new menu item
export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true })
}

// Update menu item availability
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

// Feature: Availability · owner 2410946
// Update whether a menu item is sold out.
export const setItemSoldOut = (vendorId, itemId, soldOut) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), {
    soldOut,
    available: !soldOut,
  })

// Delete a menu item
export const deleteMenuItem = (vendorId, itemId) => deleteDoc(doc(db, 'vendors', 
vendorId, 'menu', itemId))
 
// Copy vendors.json into Firestore
// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}