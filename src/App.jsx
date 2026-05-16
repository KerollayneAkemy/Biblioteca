import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider } from './lib/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Reader from './pages/Reader';

const Layout = () => {
  const location = useLocation();
  const isReader = location.pathname.startsWith('/leitor');
  const isAuth   = location.pathname === '/login';
  const hideNav  = isReader || isAuth;

  return (
    <div className="app-layout">
      <Sidebar />
      <main className={`main-content${hideNav ? ' full-width' : ''}`}>
        <Routes>
          {/* Public routes */}
          <Route path="/"           element={<Home />} />
          <Route path="/catalogo"   element={<Catalog />} />
          <Route path="/login"      element={<Auth />} />
          <Route path="/leitor/:id" element={<Reader />} />

          {/* Protected routes — require login */}
          <Route path="/perfil" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
