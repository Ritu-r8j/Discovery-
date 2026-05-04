import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import HowToUse from './HowToUse';
import RecipeResults from './RecipeResults';
import RecipeDetail from './RecipeDetail';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Pricing from './Pricing';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { AuthProvider } from './components/auth/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/recipes" element={
            <ProtectedRoute>
              <RecipeResults />
            </ProtectedRoute>
          } />
          <Route path="/recipe/:id" element={
            <ProtectedRoute>
              <RecipeDetail />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
);