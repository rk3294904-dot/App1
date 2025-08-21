import React from 'react';
import { motion } from 'framer-motion';
import { LogOut, Shield, Smartphone, LogIn } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  onAdminClick?: () => void;
  isAdminView?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onAdminClick, isAdminView }) => {
  const { user, isAdmin, logout, setShowLogin } = useAuth();

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-black/20 backdrop-blur-lg border-b border-purple-500/20 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              APK Store
            </h1>
          </motion.div>

          <div className="flex items-center space-x-4">
            {!user ? (
              <motion.button
                onClick={() => setShowLogin(true)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
              >
                <LogIn className="h-4 w-4" />
                <span>Admin Login</span>
              </motion.button>
            ) : isAdmin ? (
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={onAdminClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  isAdminView 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' 
                    : 'bg-white/10 text-purple-300 hover:bg-white/20'
                }`}
              >
                <Shield className="h-4 w-4" />
                <span>{isAdminView ? 'View Apps' : 'Admin Panel'}</span>
              </motion.button>

              <motion.button
                onClick={logout}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg font-medium transition-all"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </motion.button>
            </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;