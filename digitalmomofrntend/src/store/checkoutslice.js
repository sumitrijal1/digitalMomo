import { createSlice } from "@reduxjs/toolkit";
import { apiauthen} from "../http/index";


const statususe = Object.freeze({
  IDLE:"idle",
    SUCCESS:'success',
    ERROR:'error',
    LOADING:'loading'
})



const checkoutslice = createSlice({
    name:"checkout",
    initialState :{
       datas:[],
       status:statususe.IDLE,
       orders:[]
      
    },
    reducers:{
        setOrder(state,action){
            state.datas=action.payload
        },
        setStatus(state,action){
            state.status =action.payload
        },
        setOrders(state,action){
          state.orders =action.payload
        },
        updatedorderstatus(state,action){
          const status =action.payload.status
          const orderId = action.payload.orderId
          const  updatedorder =state.orders.map((order)=>{
            order._id===orderId ?{...order,orderstatus:status}: order
          })
          state.orders =updatedorder
        }
       
       
    }
})
 export const {setOrder,setStatus,setOrders,updatedorderstatus} = checkoutslice.actions

 export default checkoutslice.reducer

//since reducer is synchronous so we make function outside the reducer
export function checkout(data) {
  return async function chekcoutThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      //if there is object then wrap it inside the curly bracket and since data is holding the object so need here brakcet since it is not object itself
      const response = await apiauthen.post("/orders",data)
      dispatch(setOrder(response.data.data))
      
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}
export function fetchorder() {
  return async function fetchorderThunk(dispatch) {
    dispatch(setStatus(statususe.LOADING))
    try {
      //if there is object then wrap it inside the curly bracket and since data is holding the object so need here brakcet since it is not object itself
      const response = await apiauthen.get("/orders")
      dispatch(setOrders(response.data.data))
      
      dispatch(setStatus(statususe.SUCCESS))
      
    } catch (error) {
      dispatch(setStatus(statususe.ERROR))
      
    }
  }
}


