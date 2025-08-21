import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApps } from '../hooks/useApps';
import AppCard from './AppCard';
import SearchBar from './SearchBar';

const AppGrid: React.FC = () => {
  const { apps, loading, incrementDownload } = useApps();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredApps = useMemo(() => {
    return apps.filter(app =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [apps, searchTerm]);

  const handleDownload = async (appId: string) => {
    await incrementDownload(appId);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20"
            >
              <div className="animate-pulse">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-16 h-16 bg-purple-500/30 rounded-xl"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-purple-500/30 rounded mb-2"></div>
                    <div className="h-3 bg-purple-500/20 rounded"></div>
                  </div>
                </div>
                <div className="h-32 bg-purple-500/20 rounded-lg mb-4"></div>
                <div className="h-12 bg-purple-500/30 rounded-xl"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
          Discover Amazing Apps
        </h1>
        <p className="text-xl text-purple-200/80 mb-8 max-w-2xl mx-auto">
          Download the latest and greatest mobile applications, carefully curated for you.
        </p>
        
        <SearchBar 
          value={searchTerm} 
          onChange={setSearchTerm}
          placeholder="Search for apps..." 
        />
      </motion.div>

      {filteredApps.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-8xl mb-6">🔍</div>
          <h3 className="text-2xl font-semibold text-white mb-4">
            {searchTerm ? 'No apps found' : 'No apps available'}
          </h3>
          <p className="text-purple-200/70 text-lg">
            {searchTerm 
              ? `Try searching for something else or check back later.` 
              : 'Apps will appear here once they are added by an admin.'
            }
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredApps.map((app, index) => (
            <AppCard
              key={app.id}
              app={app}
              onDownload={handleDownload}
              delay={index * 0.1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AppGrid;