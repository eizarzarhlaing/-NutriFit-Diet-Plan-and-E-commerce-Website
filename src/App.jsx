import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Layout from './layout/Layout';
import HomePage from './pages/HomePage';
import DietPlansPage from './pages/DietPlansPage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route element={<Layout />}>
          <Route index element={<HomePage />} />
            <Route path='/home' element={<HomePage />} />
            <Route path="/diet-plans" element={<DietPlansPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/checkout" element={<CheckoutPage></CheckoutPage>}></Route>
            <Route path='/login' element={<LoginPage></LoginPage>}></Route>
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;