import { createSlice } from "@reduxjs/toolkit";
import {API, apiauthen} from "../http/index";


const statususe = Object.freeze({
  IDLE:"idle",
    SUCCESS:'success',
    ERROR:'error',
    LOADING:'loading'
})



const authslice = createSlice({
    name:"auth",
    initialState :{
       data:[],
       status:statususe.IDLE,
       token:"",
       email:''
     
    },
    reducers:{
        setUser(state,action){
            state.data = action.payload  
        },
        setStatus(state,action){
            state.status =action.payload
        },
        settoken(state,action){
          state.token = action.payload
        },
        //here logout is a sync function and we can also make the sync reducer function like this
        //for async function we should like the below 
        logout(state,action){
          state.data =[]
          state.token = null
          state.status = statususe.SUCCESS
        },
        setEmail(state,action){
          state.email=action.payload
        }
       
    }
})
 export const {setUser,setStatus,settoken,logout,setEmail} = authslice.actions

 export default authslice.reducer

//since reducer is synchronous so we make function outside the reducer
export function registeruser(data) {
  return async function registerUserThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await API.post("/register",data)
      
      
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}

export function loginuser(data){
  return async function loginuserThunk(dispatch){
    dispatch(setStatus(statususe.LOADING))
   try {
    const response = await API.post("/login",data) 
    dispatch(setUser(response.data.data))
    dispatch(settoken(response.data.token))
    dispatch(setStatus(statususe.SUCCESS))
     
   } catch (error) {
      dispatch(setStatus(statususe.ERROR))
   }
  }

}
export function fetchprofile() {
  return async function fetchprofileThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.post("/profile")
      dispatch(setUser(response.data.data))
      
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
export function forgotpassword(email) {
  return async function forgotpasswordThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.post("/forgotpassword",{email})
      dispatch(setEmail(response.data.data))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
export function verifyotp(data) {
  return async function verifyotpThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.post("/verifyotp",data)
      dispatch(setEmail(data.email))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
