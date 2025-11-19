 import { configureStore } from '@reduxjs/toolkit'
import {todoSlice} from '../Features/todo/todoSlice.js'

 export const store = configureStore({
    reducer:{
        todo:todoSlice
    }
 })
  export default store;