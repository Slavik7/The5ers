import { Routes, Route } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PortfolioPage from './pages/PortfolioPage';
import StocksSearchPage from './pages/StocksSearchPage';
import StockDetailsPage from './pages/StockDetailsPage';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';

import { meThunk } from '../store/authSlice';
import RequireAuth from './auth/RequireAuth';
export default function App() {
  const dispatch = useAppDispatch();
  const { token, bootstrapped } = useAppSelector((s) => s.auth);
  useEffect(() => {
    if (token && !bootstrapped) dispatch(meThunk());
  }, [token, bootstrapped, dispatch]);
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/stocks-search" element={<StocksSearchPage />} />
          <Route path="/stock/:symbol" element={<StockDetailsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
