import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '../model/firebase'

export const fetchUserState = createAsyncThunk('advent/fetch', async (uid) => {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, { openedDays: [], starredDays: [] })
    return { openedDays: [], starredDays: [] }
  }
  return snap.data()
})

export const openDay = createAsyncThunk('advent/openDay', async ({ uid, day }) => {
  await updateDoc(doc(db, 'users', uid), { openedDays: arrayUnion(day) })
  return day
})

export const toggleStar = createAsyncThunk('advent/toggleStar', async ({ uid, day, starred }) => {
  await updateDoc(doc(db, 'users', uid), {
    starredDays: starred ? arrayRemove(day) : arrayUnion(day),
  })
  return { day, starred: !starred }
})

const slice = createSlice({
  name: 'advent',
  initialState: { openedDays: [], starredDays: [], status: 'idle', error: null },
  reducers: {
    reset: () => ({ openedDays: [], starredDays: [], status: 'idle', error: null }),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserState.pending, (s) => { s.status = 'loading' })
      .addCase(fetchUserState.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.openedDays = a.payload.openedDays ?? []
        s.starredDays = a.payload.starredDays ?? []
      })
      .addCase(fetchUserState.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
      .addCase(openDay.fulfilled, (s, a) => { s.openedDays.push(a.payload) })
      .addCase(toggleStar.fulfilled, (s, a) => {
        const { day, starred } = a.payload
        if (starred) s.starredDays.push(day)
        else s.starredDays = s.starredDays.filter((d) => d !== day)
      })
  },
})

export const { reset } = slice.actions
export default slice.reducer