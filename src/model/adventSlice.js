import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from './firebase'
import { localDateStr, shuffledImages } from '../assets/slots'

export const fetchUserState = createAsyncThunk('advent/fetch', async (uid) => {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    const empty = { openedDays: [], starredDays: [], openedOn: {}, names: {}, sealOrder: [] }
    await setDoc(ref, empty)
    return empty
  }
  return snap.data()
})

export const openDay = createAsyncThunk('advent/openDay', async ({ uid, day, sealOrder }) => {
  const today = localDateStr()
  const order = sealOrder?.length ? sealOrder : shuffledImages()

  await updateDoc(doc(db, 'users', uid), {
    openedDays: arrayUnion(day),
    [`openedOn.${day}`]: today,
    ...(sealOrder?.length ? {} : { sealOrder: order }),
  })

  return { day, today, sealOrder: order }
})

export const toggleStar = createAsyncThunk('advent/toggleStar', async ({ uid, day, starred }) => {
  await updateDoc(doc(db, 'users', uid), {
    starredDays: starred ? arrayRemove(day) : arrayUnion(day),
  })
  return { day, starred: !starred }
})

export const setName = createAsyncThunk('advent/setName', async ({ uid, day, name }) => {
  const trimmed = name.trim().slice(0, 40)
  await updateDoc(doc(db, 'users', uid), { [`names.${day}`]: trimmed })
  return { day, name: trimmed }
})

const initialState = {
  openedDays: [],
  starredDays: [],
  openedOn: {},
  names: {},
  sealOrder: [],
  status: 'idle',
  error: null,
}

const slice = createSlice({
  name: 'advent',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserState.pending, (s) => { s.status = 'loading' })
      .addCase(fetchUserState.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.openedDays = a.payload.openedDays ?? []
        s.starredDays = a.payload.starredDays ?? []
        s.openedOn = a.payload.openedOn ?? {}
        s.names = a.payload.names ?? {}
        s.sealOrder = a.payload.sealOrder ?? []
      })
      .addCase(fetchUserState.rejected, (s, a) => {
        s.status = 'failed'
        s.error = a.error.message
      })
      .addCase(toggleStar.fulfilled, (s, a) => {
        const { day, starred } = a.payload
        if (starred) {
          if (!s.starredDays.includes(day)) s.starredDays.push(day)
        } else {
          s.starredDays = s.starredDays.filter((d) => d !== day)
        }
      })
      .addCase(setName.fulfilled, (s, a) => {
        const { day, name } = a.payload
        if (name) s.names[day] = name
        else delete s.names[day]
      })
      .addCase(openDay.fulfilled, (s, a) => {
        const { day, today, sealOrder } = a.payload
        if (!s.openedDays.includes(day)) s.openedDays.push(day)
        s.openedOn[day] = today
        if (sealOrder?.length) s.sealOrder = sealOrder
      })
  },
})

export const { reset } = slice.actions
export default slice.reducer