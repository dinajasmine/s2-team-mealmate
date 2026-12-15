import { useEffect, useState } from 'react'
import {
  getFirestore, collection, doc, getDocs, setDoc,
  onSnapshot, query, where, serverTimestamp,
} from 'firebase/firestore'

export const ALLERGEN_LIST = [
  'Peanuts', 'Tree nuts', 'Milk', 'Egg', 'Soy',
  'Wheat (gluten)', 'Fish', 'Shellfish', 'Sesame',
]

// Find the shop(s) that belong to this user
export async function fetchMyShops(uid) {
  const db = getFirestore()
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// Get the menu items of one shop
export async function fetchMenu(vendorId) {
  const db = getFirestore()
  const snap = await getDocs(collection(db, 'vendors', vendorId, 'menu'))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// Save the label of one menu item
export async function saveLabel({ itemId, vendorId, ownerUid, halal, allergens }) {
  const db = getFirestore()
  await setDoc(doc(db, 'foodLabels', itemId), {
    itemId,
    vendorId,
    ownerUid,
    halal,
    allergens,
    updatedAt: serverTimestamp(),
  })
}

// Live list of all labels, as { itemId: label }
export function useFoodLabels() {
  const [labels, setLabels] = useState({})
  useEffect(() => {
    const db = getFirestore()
    const unsubscribe = onSnapshot(
      collection(db, 'foodLabels'),
      (snap) => {
        const map = {}
        snap.forEach((d) => { map[d.id] = d.data() })
        setLabels(map)
      },
      (err) => console.error('foodLabels:', err)
    )
    return unsubscribe
  }, [])
  return labels
}
export function useFoodLabel(itemId) {
  const [label, setLabel] = useState(null)
  useEffect(() => {
    if (!itemId) return
    const db = getFirestore()
    const unsubscribe = onSnapshot(
      doc(db, 'foodLabels', itemId),
      (snap) => setLabel(snap.exists() ? snap.data() : null),
      (err) => console.error('foodLabel:', err)
    )
    return unsubscribe
  }, [itemId])
  return label
}