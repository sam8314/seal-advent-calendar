import { auth } from '../model/firebase'
import { openDay as openDayThunk, toggleStar as toggleStarThunk, setName as setNameThunk, } from '../model/adventSlice'
import { useAppDispatch, useAppSelector } from './useAppHooks'

export function useAdvent() {
  const dispatch = useAppDispatch()
  const openedDays = useAppSelector((s) => s.advent.openedDays)
  const starredDays = useAppSelector((s) => s.advent.starredDays)
  const status = useAppSelector((s) => s.advent.status)
  const uid = auth.currentUser?.uid
  const openedOn = useAppSelector((s) => s.advent.openedOn)
  const names = useAppSelector((s) => s.advent.names)
  const sealOrder = useAppSelector((s) => s.advent.sealOrder)

  return {
    openedDays,
    starredDays,
    openedOn,
    names,
    status,
    sealOrder,
    openDay: (day) => dispatch(openDayThunk({ uid, day, sealOrder })),
    toggleStar: (day) =>
      dispatch(toggleStarThunk({ uid, day, starred: starredDays.includes(day) })),
      setName: (day, name) => dispatch(setNameThunk({ uid, day, name })),
  }
}