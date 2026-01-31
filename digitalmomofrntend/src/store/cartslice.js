import { createSlice } from "@reduxjs/toolkit";
import { apiauthen } from "../http/index";

const statususe = Object.freeze({
  IDLE:"idle",
    SUCCESS:'success',
    ERROR:'error',
    LOADING:'loading'
})



const cartslice = createSlice({
    name:"cart",
    initialState :{
        items:[],
        status:statususe.IDLE
    }

    ,
    reducers:{
        setItems(state,action){
           state.items=action.payload
        },
        setStatus(state,action){
            state.status =action.payload
        },
        updateitems(state,action){
          //like this have nothing to do with backend data it looks like we are uploading data from the backend but we are doing two different 
          //thing like we update the quantty in backend differently and in ui differently they both have no connection but seems like working parallely
          

          //hamile each individual index choose gardai kina gareko vane hamile purai cart lai update gareko chaina 
          //tesbitra ko kunai part lai gareko ho yedi backend bata purai updated cart pako vaye sidai state.item=action.payload garda hunthiyo
          //tara ya hamile bakend bata matra updated quantity pako vayera hamile index nikalera tesma ma tar update gareko 
          
          const index= state.items.findIndex(item=>item.product._id ===action.payload.productId)
          if(index !==-1){
            state.items[index].quantity = action.payload.quantity
          }
        },
        deleteitems(state,action){
          state.items = state.items.filter(item=>item.product._id !== action.payload.productId)
          // const index= state.items.findIndex(item=>item.product._id ===action.payload.productId)
          // state.items.splice(index,1)

          
        },
        emptycart(state,action){
          state.items =[]
        }

        
    }
})
export const {setItems,setStatus,updateitems,deleteitems,emptycart} = cartslice.actions

 export default cartslice.reducer
// You are exporting the reducer as the DEFAULT export.
// That means:
// You did not export something named cartreducer
// You exported one default value, which happens to be cartslice.reducer
// All of these are valid and equivalent:
// import cartreducer from "./cartslice";
// import cartReducer from "./cartslice";
// import reducer from "./cartslice";
// import abc from "./cartslice";

// export default something;
// ⬇️

// js
// Copy code
// import ANY_NAME_YOU_WANT from "./file";
export function addtocart(productId) {
  return async function addtocartThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.post(`/cart/${productId}`)
      dispatch(setItems(response.data.data))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
//here in both we are use setitems but it will overwrite the value 
//we generally send the data from post request if we need the data in ui 
//immediately like here if we add to cart then we need to send  the data immediatley in the ui so 
//we are send the data from the post request

export function fetchcartitems() {
  return async function fetchcartThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.get(`/cart`)
      dispatch(setItems(response.data.data))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
export function updatecartitem(productId,quantity) {
  return async function updatecartitemThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.patch(`/cart/${productId}`,{quantity})
      dispatch(updateitems({productId,quantity}))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
export function deletecartitem(productId) {
  return async function deletecartitemThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      const response = await apiauthen.delete(`/cart/${productId}`)
      dispatch(deleteitems({productId}))
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}