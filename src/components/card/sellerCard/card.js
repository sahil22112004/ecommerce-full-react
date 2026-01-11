import { useState } from "react";
import { Link } from "react-router";
import "./card.css"
import { useSelector, useDispatch } from 'react-redux'
import {handleAddToCart} from '../../../redux/slices/authSlice.js'
import {handleViewProduct,handleOutOfScope, handleDeleteProduct, handleEditProduct} from '../../../redux/slices/productSlice.js'
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';





function Card({product}) {
    const loginschema = z.object({
        stock: z.coerce.number().min(1, "Stock must be at least 1"),
        price: z.coerce.number().min(1, "Price must be at least 1"),
      });
    const {
        register, 
        handleSubmit,
        formState: { errors },
      } = useForm({
        resolver: zodResolver(loginschema),
        defaultValues: {
          stock: '',
          price: '',
        },
      });


    const [isEditing,setisEditing] = useState(false)
    const dispatch = useDispatch()

    const handleOutOfStock = (id) =>{
        dispatch(handleOutOfScope(id))

    }
    const handleDelete = (id)=>{
        dispatch(handleDeleteProduct(id))
    }
    const onSubmit= (data) =>{
        const editData ={
            id:product.id,
            ...data
        }
        dispatch(handleEditProduct(editData))
        setisEditing(!isEditing)
    }

  return (
    <>
    {product.isBlocked
      ?(<div className="card" >This product is blocked.Contact Admin</div>)
    :(!isEditing
    ?<div className="card">
      <img src={product.img} alt={product.name} style={{ width: '100%' }} />
      <div className="container">
        <h4><b>{product.name}</b></h4>
        <p>{product.description}</p>
        <h2>${product.price}</h2>
      </div>
       <div className="button-group">
      {!product.isOutOfStock 
      ?<button className="addCartButton"  onClick={()=>handleOutOfStock(product.id)}>Out Of Stock</button>
      :<button className="addCartButton"  onClick={()=>handleOutOfStock(product.id)}>In Stock</button>}
        <button className="viewButton"  onClick={()=>setisEditing(!isEditing)}>edit</button>
      </div>
    </div>
    :<div className="form-card">
    <form onSubmit={handleSubmit(onSubmit)}>
        <label>Stock</label><br/>
        <input type="number" defaultValue={product.stock} {...register("stock",{required: true})} /><br/>
        <label>Price</label><br/>
        <input type="number" defaultValue={product.price} {...register("price",{required: true})} /><br/>
        <button className="delete-button" onClick={()=>handleDelete(product.id)} >Delete Product</button><br/>
        <div className="button-group">
        <button type="submit" className="submit-button" >done</button> 
        <button className="cancel-button" onClick={()=>setisEditing(!isEditing)}>Cancel</button>
        </div>

    </form>
    </div>
    )
  }
    
    </>
  );
}

export default Card
