import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    users: [{
      id: 1,
      userName: "admin",
      email: "admin@gmail.com",
      role: "admin",
      password: "admin123",
    }],
    currentUser: null,
    cartInfo:[]
}

const authSlice = createSlice({
  name: 'auth',
  initialState: initialState,
  reducers: {
    handleRegister(state,action){
        state.users.push(
        action.payload
        )
    },
    handleCurrentUser (state,action){
        state.currentUser = action.payload

    },

    handleLogout (state){
      state.currentUser=null
    },
    handleAddToCart (state,action){
      const product = action.payload
      const existing = state.cartInfo.find((item)=>item.id==product.id)
      if(existing){
        existing.Quantity += 1
      }else{
        state.cartInfo.push({...product,Quantity:1})
      }
    },
    handleIncrementQty(state,action){
     state.cartInfo = state.cartInfo.map((products)=>products.id===action.payload ? {...products,Quantity:products.Quantity+1}:products)
    },
    handleDecrementQty(state,action){
      state.cartInfo = state.cartInfo
      .map((products)=>products.id===action.payload ? {...products,Quantity:products.Quantity-1}:products)
      .filter((item)=>item.Quantity > 0)
    },
    handleUserBlock(state,action){
      console.log("block working")
        const User = state.users.find((user)=>user.id==action.payload)
        User.isBlocked = !User.isBlocked
        console.log("ACTUAL STATE:", JSON.parse(JSON.stringify(state)))
    },
    handleCheckOut(state,action){
      const User = state.users.find((user)=>user.id==action.payload)
      User.orderhistory.push(state.cartInfo)
      state.cartInfo = []
      const currentuser = state.users.find((user)=>user.id==action.payload)
      state.currentUser = currentuser

    },
    handleHouseAddress(state,action){
      const User = state.users.find((user)=>user.id==action.payload.id)
      User.houseNo = action.payload.houseaddress

    }


    },
  },
)

export const { handleRegister,handleCurrentUser,handleLogout ,handleAddToCart,handleIncrementQty,handleDecrementQty,handleUserBlock
  ,handleCheckOut ,handleHouseAddress
 }  = authSlice.actions
export default authSlice.reducer
