import { configureStore } from '@reduxjs/toolkit'
import adventReducer from './adventSlice'

export const store = configureStore({ reducer: { advent: adventReducer } })