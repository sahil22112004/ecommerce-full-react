import { useSelector,useDispatch } from 'react-redux';
import Card from "../../../components/card/sellerCard/card.js";
import "./sellerDashboard.css";
import { Link } from "react-router-dom"; // <-- should be react-router-dom
import { handleLogout } from '../../../redux/slices/authSlice.js';
import { useNavigate } from "react-router";




function SellerDashboard() {
    const dispatch = useDispatch()
    const navigate = useNavigate();

    const Products = useSelector(state => state.products.productsData )||[]
    const handleLogOutButton = () =>{
        dispatch(handleLogout())
        navigate('/')
      }
    
  return (
    <>
      <header>
        <h1>Your Store</h1>

        <input
          type="text"
          placeholder="Search your products..."
        />

        <div className='button-section'>
        <Link to="/Addproduct" >
          <button className='addtocart-button' >Add Product</button>
        </Link>
        <button className='logging-button' onClick={()=>handleLogOutButton()}>Log Out</button>
        </div>
      </header>

      <main>
        {Products.length > 0 ? (
          Products.map((item) => (
            <Card key={item.id} product={item} />
          ))
        ) : (
          <p>No products added</p>
        )}
      </main>

      <footer>Ecommerce site</footer>
    </>
  );
}

export default SellerDashboard;

