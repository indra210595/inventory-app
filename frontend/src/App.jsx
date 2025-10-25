import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectRoute from "./components/ProtectRoutes";
import RedirectIfAuth from "./components/RedirectIfAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./components/DashboardLayout";
import Products from "./pages/masters/Products";
import Categories from "./pages/masters/Categories";
import Suppliers from "./pages/masters/Suppliers";
import StockTransactions from "./pages/StockTransactions";

function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            <RedirectIfAuth >
              <Login />
            </RedirectIfAuth>
          }
        />
        <Route 
          path="/register" 
          element={
            <RedirectIfAuth>
              <Register />
            </RedirectIfAuth>
          }
        />
        <Route
          path="/"
          element={
            <ProtectRoute>
              <DashboardLayout >
                <Dashboard />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
        <Route
          path="/master/products"
          element={
            <ProtectRoute>
              <DashboardLayout>
                <Products />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
        <Route
          path="/master/categories"
          element={
            <ProtectRoute>
              <DashboardLayout>
                <Categories />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
        <Route
          path="/master/suppliers"
          element={
            <ProtectRoute>
              <DashboardLayout>
                <Suppliers />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
        <Route
          path="/stock_transactions"
          element={
            <ProtectRoute>
              <DashboardLayout>
                <StockTransactions />
              </DashboardLayout>
            </ProtectRoute>
          }
        />
      </Routes>
      <ToastContainer position="top-center" autoClose={3000} />
    </Router>
  )
}

export default App;
