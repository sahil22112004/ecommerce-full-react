import { useState } from "react";
import { Link } from "react-router";
import "./card.css"
import { useSelector, useDispatch } from 'react-redux'
import {handleAddToCart} from '../../../redux/slices/authSlice.js'
import {handleViewProduct} from '../../../redux/slices/productSlice.js'


function Card({product}) {
    const dispatch = useDispatch()
    // const checking = useSelector((state)=>state.auth)
    // console.log(checking,"checking state")
    //   const existing = checking.currentUser.cartInfo.find((item)=>item.id== 234567890)
    //   console.log("cart",existing)
    // const [cartItem,setCartItem]=useState([])

    const addToCart=(product)=>{
      console.log("working",product)
      dispatch(handleAddToCart(product))
    }
    const handleView = (id) =>{
      dispatch(handleViewProduct(id))

    }



  return (
    <div className="card">
      <img src={product.img} alt={product.name} style={{ width: '100%' }} />
      <div className="container">
        <h4><b>{product.name}</b></h4>
        <p>{product.discription}</p>
        <h2>${product.price}</h2>
      </div>
       
       <div className="button-group">
        {!product.isOutOfStock
      ?<button className="addCartButton" onClick={()=>addToCart(product)}>Add to cart</button>
      :<div>
        <h3>Out of Stock</h3>
      </div>
       }
      <Link to='/ViewPage'><button className="viewButton" onClick={()=>handleView(product.id)} >View</button></Link>
      </div>
    </div>
  );
}

export default Card


