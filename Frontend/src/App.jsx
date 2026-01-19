import { Routes, Route } from "react-router-dom";


import './App.css'
import Signup from '../pages/Signup'
import UserSignIn from '../pages/UserSignIn'
import AdminSignIn from "../pages/AdminSignIn";
import CollectionPage from '../pages/CollectionPage'
import EditProduct from "../pages/EditProduct";
import Cart from '../pages/Cart'
import Checkout from "../components/Checkout";
import CreateProduct from '../pages/CreateProduct'
import ProductManagement from "../pages/AdminDashboard";

function App() {

  return (
   <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/admin/products/new" element={<CreateProduct />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/" element={<CollectionPage/>} />
      <Route path="/offers" element={<CollectionPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/user/signin" element={<UserSignIn />} />
      <Route path="/admin/dashboard" element={<ProductManagement />} />
      <Route path="/admin/products/edit/:id" element={<EditProduct />} />
      <Route path="/admin/signin" element={<AdminSignIn />} />
    </Routes>
  )
}

export default App
