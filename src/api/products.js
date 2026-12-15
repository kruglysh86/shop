import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { db } from '../firebase.js'

/**
 * Все товары из коллекции products в Firestore.
 *
 * @returns {Promise<object[]>}
 */
export async function getProducts() {
  const snapshot = await getDocs(collection(db, 'products'))
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }))
}

/**
 * Один товар по id из Firestore.
 *
 * @param {string} id
 * @returns {Promise<object | null>}
 */
export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, 'products', id))
  if (!snapshot.exists()) {
    return null
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  }
}
