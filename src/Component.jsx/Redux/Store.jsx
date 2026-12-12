import { configureStore } from "@reduxjs/toolkit";
import  filterslice from "./FilterSlice.jsx"
export const  store= configureStore({reducer:{
    filters:filterslice
},


})