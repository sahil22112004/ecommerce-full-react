import { useSelector, useDispatch } from 'react-redux'
import { handleSearchProduct } from '../../../redux/slices/productSlice.js'
// import {handleLogout} from '../../redux/slices/authslice.js'
import { useNavigate } from "react-router";

import { useEffect, useState } from "react";
import Card from "../../../components/card/customerCard/card.js";
import "./dashboard.css";
import { Link } from "react-router";
import { handleLogout } from '../../../redux/slices/authSlice.js';

function DashBorad() {
    const products = useSelector((state) => state.products.productsData.filter((product)=>!product.isBlocked))
    const searchingProducts = useSelector((state) => state.products.searchData)
    const dispatch = useDispatch()
    const currentUser = useSelector((state)=>state.auth.currentUser) 
    const navigate = useNavigate();
    const [searchItem, setSearchItem] = useState("");


  const handleLogOutButton = () =>{
    dispatch(handleLogout())
  }


useEffect(()=>{
     const timer = setTimeout(() => {
    dispatch(handleSearchProduct(searchItem))
    }, 2000);
    return () => clearTimeout(timer);

},[searchItem])

  const isSearching = searchItem.trim() !== "";
  const displayProducts = isSearching ? searchingProducts : products;


  return (
    <>
      <header>
        <h1>DashBoard</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={searchItem}
          onChange={(e) => setSearchItem(e.target.value)}
        />

        <div className='button-section'>
        <Link to="/cart">
          <button className='cart-button'>Cart</button>
        </Link>
        {currentUser
        ?<button className='logging-button' onClick={()=>handleLogOutButton()}>Log Out</button>
        :<button className='logging-button' onClick={()=>navigate('/')}>Log In</button>
        }
        </div>
      </header>

      <main>
        {displayProducts.length > 0 ? (
          displayProducts.map((item) => (
            <Card

              key={item.id}
              product={item}
            />
          ))
        ) : (
          <p>No products found</p>
        )}
      </main>

      <footer>Ecommerce site</footer>
    </>
  );
}

export default DashBorad;




