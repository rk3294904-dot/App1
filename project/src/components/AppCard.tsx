import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, Star, Clock, ExternalLink } from 'lucide-react';
import { AppData } from '../types/App';
import toast from 'react-hot-toast';

interface AppCardProps {
  app: AppData;
  onDownload: (id: string) => void;
  delay?: number;
}

const AppCard: React.FC<AppCardProps> = ({ app, onDownload, delay = 0 }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (isDownloading) return;
    
    setIsDownloading(true);
    try {
      await onDownload(app.id);
      
      // Trigger actual download
      const link = document.createElement('a');
      link.href = app.apkUrl;
      link.download = `${app.title.replace(/\s+/g, '_')}.apk`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Download started!');
    } catch (error) {
      toast.error('Download failed. Please try again.');
    } finally {
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="group relative bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        {/* App Logo and Info */}
        <div className="flex items-start space-x-4 mb-4">
          <motion.div
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <img
              src={app.logoUrl || 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'}
              alt={app.title}
              className="w-16 h-16 rounded-xl object-cover shadow-lg ring-2 ring-purple-500/30"
            />
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white mb-2 truncate group-hover:text-purple-300 transition-colors">
              {app.title}
            </h3>
            <p className="text-purple-200/80 text-sm leading-relaxed line-clamp-2">
              {app.description}
            </p>
          </div>
        </div>

        {/* Screenshots */}
        {app.screenshotUrls && app.screenshotUrls.length > 0 && (
          <div className="mb-4">
            <div className="relative rounded-lg overflow-hidden bg-black/20">
              <img
                src={app.screenshotUrls[currentScreenshot] || 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop'}
                alt={`${app.title} screenshot`}
                className="w-full h-32 object-cover"
              />
              {app.screenshotUrls.length > 1 && (
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {app.screenshotUrls.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentScreenshot(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentScreenshot === index 
                          ? 'bg-purple-400' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between mb-6 text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-purple-300">
              <Download className="h-4 w-4" />
              <span className="font-medium">{app.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1 text-blue-300">
              <Star className="h-4 w-4" />
              <span className="font-medium">4.{Math.floor(Math.random() * 10)}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 text-gray-400">
            <Clock className="h-4 w-4" />
            <span>{app.createdAt.toLocaleDateString()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <motion.button
            onClick={handleDownload}
            disabled={isDownloading}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 ${
              isDownloading
                ? 'bg-purple-800 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              {isDownloading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="h-5 w-5" />
                  <span>Download APK</span>
                </>
              )}
            </div>
          </motion.button>

          {app.websiteUrl && (
            <motion.a
              href={app.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-2 px-6 rounded-xl font-medium text-purple-300 border border-purple-500/30 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Visit Website</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AppCard;