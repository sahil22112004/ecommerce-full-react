import { useState } from "react";
import { useParams } from "react-router";
import { useEffect } from "react";
import "./view.css"
import { Link } from "react-router";
import { useSelector, useDispatch } from 'react-redux'


function ViewPage() {
  const productInfo = useSelector((state) => state.products.viewProduct) 
  if (!productInfo) return <p>Product not found.</p>;

  return (
    <div className="main-container">
        <div>
           <Link to="/dashboard"><button>Home</button></Link>
            <Link to="/cart"><button>Cart</button></Link>
        </div>
    <div className="info-container">
      <h1>{productInfo.name}</h1>
      <img src={productInfo.img} alt={productInfo.name} />
      <div>
        <p>Seller Name = {productInfo.userInfo?productInfo.userInfo.userName:'Not provided'}</p>
        <p>Seller Email = {productInfo.userInfo?productInfo.userInfo.email:'Not provided'}</p>
      <p>Product Discription = {productInfo.discription}</p>
      <h4>product Price = ${productInfo.price}</h4>
      </div>
    </div>
    </div>
  );
}

export default ViewPage;
