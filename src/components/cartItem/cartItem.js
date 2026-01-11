import "./cartItem.css"
import {handleIncrementQty,handleDecrementQty} from '../../redux/slices/authSlice.js'
import { useSelector, useDispatch } from 'react-redux'


function CartItem({ item}) {
      const dispatch = useDispatch()

      const incrementQty = (id) =>{
        dispatch(handleIncrementQty(id))
      }

      const decrementQty = (id) =>{
        dispatch(handleDecrementQty(id))
      }

  return (
    <div className="cart-item">
  <img className="item-img" src={item.img} alt={item.title} />
  <h4>{item.name}</h4>

    <h3>${item.price}</h3>

  <div className="item-qty">
    <button onClick={() => decrementQty(item.id)}>-</button>
    <span>{item.Quantity}</span>
    <button onClick={() => incrementQty(item.id)}>+</button>
  </div>
</div>

  );
}

export default CartItem;
