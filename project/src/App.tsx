import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import Layout from './components/Layout';
import Header from './components/Header';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import AppGrid from './components/AppGrid';

function App() {
  const { user, loading, isAdmin, showLogin, setShowLogin } = useAuth();
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-purple-200 text-lg">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Header 
        onAdminClick={() => setShowAdminPanel(!showAdminPanel)}
        isAdminView={isAdmin && showAdminPanel}
      />
      
      <main className="pb-8">
        {user && isAdmin && showAdminPanel ? (
          <AdminDashboard onBack={() => setShowAdminPanel(false)} />
        ) : (
          <AppGrid />
        )}
      </main>

      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            border: '1px solid rgba(147, 51, 234, 0.3)',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
    </Layout>
  );
}

export default App;