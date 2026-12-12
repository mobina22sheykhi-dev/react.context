import { createSlice } from "@reduxjs/toolkit";
import Categoryi from "../Categoryicon";
const filterslice=createSlice({
    name:"filters",
    initialState:{
        search:"",
      selectcategory:"",
        startdate:"",
        enddate:""
    },
    reducers:{
        setsearch:(state,action)=>{
            state.search=action.payload
        },
      setselectcategory:(state,action)=>{
        state.selectcategory=action.payload
      },
   setstartdate:(state,action)=>{
    state.startdate=action.payload
   },
   setenddate:(state,action)=>{
    state.startdate=action.payload
   }
    }
})
export const{
    setsearch,
    setselectcategory,
    setstartdate,
    setenddate,
}=filterslice.actions
export default filterslice.reducer