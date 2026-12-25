import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../model/firebase'
import { login as loginModel, signup as signupModel, logout as logoutModel } from '../model/auth'
import { fetchUserState, reset } from '../model/adventSlice'
import { useAppDispatch } from './useAppHooks'

export function useAuth() {
  const [user, setUser] = useState(undefined)
  const dispatch = useAppDispatch()

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u)
      if (u) dispatch(fetchUserState(u.uid))
      else dispatch(reset())
    })
  }, [dispatch])

  return {
    user,
    loading: user === undefined,
    login: loginModel,
    signup: signupModel,
    logout: logoutModel,
  }
}