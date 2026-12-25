import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'

const USERNAME_RE = /^[a-z0-9_]{3,20}$/

export function normalizeUsername(username) {
  return username.trim().toLowerCase()
}

export function validateUsername(username) {
  const u = normalizeUsername(username)
  if (!USERNAME_RE.test(u)) {
    throw new Error('Username must be 3–20 characters: lowercase letters, digits, underscore.')
  }
  return u
}

function emailForUsername(username) {
  return `${username}@seal.local`
}

export async function signup(username, password) {
  const u = validateUsername(username)
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }
  const cred = await createUserWithEmailAndPassword(auth, emailForUsername(u), password)
  await setDoc(doc(db, 'users', cred.user.uid), {
    username: u,
    openedDays: [],
    starredDays: [],
    openedOn: {},
    names: {},
  })
  return cred.user
}

export async function login(username, password) {
  const u = normalizeUsername(username)
  return signInWithEmailAndPassword(auth, emailForUsername(u), password)
}

export const logout = () => signOut(auth)