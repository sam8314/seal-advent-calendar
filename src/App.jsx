import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { useState } from 'react'
import { useAppDispatch } from './model/hooks'
import { fetchUserState, reset } from './state/adventSlice'
import LoginScreen from './views/components/LoginScreen'
import CalendarGrid from './views/components/CalendarGrid'

export default function App() {
  const [user, setUser] = useState(undefined) // undefined = loading, null = logged out
  const dispatch = useAppDispatch()

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u)
      if (u) dispatch(fetchUserState(u.uid))
      else dispatch(reset())
    })
  }, [dispatch])

  if (user === undefined) return null
  if (!user) return <LoginScreen />
  return <CalendarGrid />
}