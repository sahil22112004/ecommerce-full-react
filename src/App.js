import './App.css';
import Login from './pages/authPages/loginPage.js';
import Signup from './pages/authPages/registerPage.js';
import CartPage from './pages/cartPage/cart.js';
import CustomerDashBoard from './pages/dashbordPages/customerDashboard/dashboard.js';
import { Routes, Route } from "react-router";
import AddProduct from './components/addProduct/addProduct.js';
import SellerDashBorad from './pages/dashbordPages/sellerDashboard/sellerDashboard.js';
import Admin from './pages/aminPage/admin.js'
import ViewPage from './pages/viewPage/view.js';
import ProtectedRoute from './routes/protectedRoute.js';
import OrderHistory from './pages/orderhistoryPage/orderHistory.js';



function App() {
  return (
    <div>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/dashBoard" element={<CustomerDashBoard/>}/>
      <Route path="/cart" element={<CartPage/>} />
      <Route path="/Addproduct" element={<ProtectedRoute allowedRoles={["seller"]}> <AddProduct/></ProtectedRoute>} />
      <Route path="/SellerDashBorad" element={ <ProtectedRoute allowedRoles={["seller"]}> <SellerDashBorad/></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}> <Admin/></ProtectedRoute>} />
      <Route path="/ViewPage" element={<ViewPage/>} />
      <Route path="/OrderHistory/:id" element={<OrderHistory/>} />
    </Routes>

     
    </div>
  );
}

export default App;
