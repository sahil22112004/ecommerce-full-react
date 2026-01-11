import { configureStore } from '@reduxjs/toolkit'
import storage from 'redux-persist/lib/storage' 
import { persistReducer, persistStore } from 'redux-persist'
import { combineReducers } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice.js'
import productReducer from './slices/productSlice.js'

const persistConfig = {
  key: 'root',  
  storage,      
}

const rootReducer = combineReducers({
  auth: authReducer,
  products : productReducer
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
})
export const persistor = persistStore(store)

