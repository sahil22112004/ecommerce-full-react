import { Link, Navigate } from "react-router";
import CartItem from "../../components/cartItem/cartItem.js";
import "./cart.css";
import { useState } from "react";
import { useSelector,useDispatch } from 'react-redux';
import { handleCheckOut,handleHouseAddress } from "../../redux/slices/authSlice.js";
import { useNavigate } from "react-router";
import { useSnackbar } from 'notistack';



function CartPage() {
  const cartItems = useSelector((state) => state.auth.cartInfo) || [];
  const currentUser = useSelector((state) => state.auth.currentUser);
  const savedAddress = currentUser?.houseNo;
  const [useSaved, setUseSaved] = useState(false);
  const [newAddress, setNewAddress] = useState("");
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const {enqueueSnackbar} = useSnackbar()
  
  

  const TotalPrice = cartItems.reduce((total, item) => total + (item.Quantity * item.price), 0);

  const finalAddress = useSaved && savedAddress ? savedAddress : newAddress;

  const handleCheckoutButton = (id) => {
    if (!finalAddress.trim()) {
      enqueueSnackbar('Please enter your address before checkout!', {autoHideDuration: 3000})
      return;
    }
    dispatch(handleCheckOut(id))
    const houseno={
      id:id,
      houseaddress:finalAddress
    }
    dispatch(handleHouseAddress(houseno))
    enqueueSnackbar("Order Place successfully!", { variant: "success" })
    console.log(currentUser)
  };

  return (
    <div className="main-container">
      <div className="header">
        <Link to="/dashboard"><h1>Ecommerce</h1></Link>
        {currentUser&&<button onClick={()=>navigate(`/OrderHistory/${currentUser.id}`)} >Order History</button>}
      </div>

      <div className="cart-block">
        <h3>Cart Page</h3>

        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cartItems.map((item) => <CartItem key={item.id} item={item} />)
        )}
      </div>

      {cartItems.length > 0 && (
        <>
          <h3>Delivery Details</h3>
          <input
            type="text"
            placeholder="Enter house address"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
          />

          {savedAddress && (
            <div style={{ marginTop: "10px" }}>
              <input
                type="checkbox"
                checked={useSaved}
                onChange={(e) => setUseSaved(e.target.checked)}
              />
              <label >
                <span>{savedAddress}</span>
              </label>
            </div>
          )}

          <h3>Total: ₹{TotalPrice}</h3>

          <button className="checkout-btn" onClick={()=>handleCheckoutButton(currentUser.id)}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default CartPage;
