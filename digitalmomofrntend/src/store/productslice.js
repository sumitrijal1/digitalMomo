import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import {API} from "../http/index";

const statususe = Object.freeze({
    SUCCESS:'success',
    ERROR:'error',
    LOADING:'loading'
})


const productslice = createSlice({
    name:"product",
    initialState :{
       data:[],
       status:statususe.SUCCESS,
       selectedproduct:{}
    },
    reducers:{
        setProducts(state,action){
            state.data = action.payload  
        },
        setStatus(state,action){
            state.status =action.payload
        },
        setSelectedProduct(state,action){
            state.selectedproduct =action.payload
        }
       
    }
})
 export const {setProducts,setStatus,setSelectedProduct} = productslice.actions

 export default productslice.reducer

//since reducer is synchronous so we make function outside the reducer
export function fetchproducts(){
    return async function fetchproductThunk(dispatch){
        dispatch(setStatus(statususe.LOADING))
        try {
            const response = await API.get("/products")
            dispatch(setProducts(response.data.data))
            dispatch(setStatus(statususe.SUCCESS))
        } catch (error) {
            dispatch(setStatus(statususe.ERROR))
        }
    }
}

export function fetchproductdetails(productid) {
  return async function fetchproductdetailsThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await API.get(`/products/${productid}`)
      dispatch(setSelectedProduct(response.data.data))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}