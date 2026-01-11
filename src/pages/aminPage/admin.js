import { current } from '@reduxjs/toolkit'
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import './admin.css'
import { handleProductBlock } from '../../redux/slices/productSlice'
import { handleUserBlock } from '../../redux/slices/authSlice'



function Admin() {
  const users = useSelector((state)=>state.auth.users.filter((user)=>user.role!='admin'))
  const products = useSelector((state)=>state.products.productsData)
  const currentUser = useSelector((state)=>state.auth.currentUser)
  const [page,setPage] = useState('usersInfo')
  const dispatch = useDispatch()
  const handleProductBlockButton = (id)=>{
    dispatch(handleProductBlock(id))
  }

  const handleUserBlockButton = (id) =>{
    dispatch(handleUserBlock(id))
  }



  return (
    <div className='main-container'>
      <div className='header'>
      <h1>Welcome ,{currentUser?currentUser.userName:''}</h1>
      </div>
      <div className='button-section' > 
        <button onClick={()=>setPage('usersInfo')}>Users</button>
        <button onClick={()=>setPage('productsInfo')} >Prducts</button>
      </div>
        {page=='usersInfo'
        && <table  border="1" cellPadding="8" >
          <thead>
            <tr>
              <th>User Name</th>
              <th>Role</th>
              <th>Block/Unblock</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user)=>(
            <tr key={user.id}>
              <td>{user.userName}</td>
              <td>{user.role}</td>
              <td>{!user.isBlocked ? <button onClick={()=>handleUserBlockButton(user.id)} >Block</button> : <button onClick={()=>handleUserBlockButton(user.id)} >Un Block</button>}</td>
            </tr>
        ))}
          </tbody>
        </table>
        
        }
        {page=='productsInfo'
        && <table  border="1" cellPadding="8" >
          <thead>
            <tr>
              <th>products Name</th>
              <th>products price</th>
              <th>Block/Unblock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product)=>(
            <tr key={product.id} >
              <td>{product.name}</td>
              <td>$ {product.price}</td>
              <td>{!product.isBlocked ? <button onClick={()=>handleProductBlockButton(product.id)} >Block</button> : <button onClick={()=>handleProductBlockButton(product.id)} >Un Block</button>}</td>
            </tr>
            ))}
          </tbody>
        </table>
        
        }
      
    </div>
  )
}

export default Admin