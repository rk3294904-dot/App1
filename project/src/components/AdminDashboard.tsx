import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Save, X, Image, Link, FileText, Trash2 } from 'lucide-react';
import { useApps } from '../hooks/useApps';
import { AppData } from '../types/App';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const { apps, addApp, updateApp, loading } = useApps();
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingApp, setEditingApp] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    apkUrl: '',
    websiteUrl: '',
    logoUrl: '',
    screenshotUrls: ['', '']
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.apkUrl) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const appData = {
        ...formData,
        screenshotUrls: formData.screenshotUrls.filter(url => url.trim() !== ''),
        addedBy: user?.email || 'admin'
      };

      if (editingApp) {
        await updateApp(editingApp, appData, user);
        toast.success('App updated successfully!');
        setEditingApp(null);
      } else {
        await addApp(appData, user);
        toast.success('App added successfully!');
        setShowAddForm(false);
      }

      setFormData({
        title: '',
        description: '',
        apkUrl: '',
        websiteUrl: '',
        logoUrl: '',
        screenshotUrls: ['', '']
      });
    } catch (error) {
      toast.error('Operation failed. Please try again.');
    }
  };

  const startEditing = (app: AppData) => {
    setEditingApp(app.id);
    setFormData({
      title: app.title,
      description: app.description,
      apkUrl: app.apkUrl,
      websiteUrl: app.websiteUrl || '',
      logoUrl: app.logoUrl || '',
      screenshotUrls: [...app.screenshotUrls, ''].slice(0, 2)
    });
  };

  const cancelEditing = () => {
    setEditingApp(null);
    setShowAddForm(false);
    setFormData({
      title: '',
      description: '',
      apkUrl: '',
      websiteUrl: '',
      logoUrl: '',
      screenshotUrls: ['', '']
    });
  };

  const updateScreenshotUrl = (index: number, url: string) => {
    const newUrls = [...formData.screenshotUrls];
    newUrls[index] = url;
    setFormData({ ...formData, screenshotUrls: newUrls });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Admin Dashboard
          </h2>
          <p className="text-purple-200/70 mt-2">Manage apps and monitor downloads</p>
        </div>
        
        <motion.button
          onClick={() => setShowAddForm(true)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
        >
          <Plus className="h-5 w-5" />
          <span>Add New App</span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {(showAddForm || editingApp) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 overflow-hidden"
          >
            <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">
                  {editingApp ? 'Edit App' : 'Add New App'}
                </h3>
                <button
                  onClick={cancelEditing}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5 text-purple-300" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <FileText className="inline h-4 w-4 mr-2" />
                    App Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter app title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <Link className="inline h-4 w-4 mr-2" />
                    APK Download URL *
                  </label>
                  <input
                    type="url"
                    value={formData.apkUrl}
                    onChange={(e) => setFormData({ ...formData, apkUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com/app.apk"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <Link className="inline h-4 w-4 mr-2" />
                    Website URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                    placeholder="Describe the app features and functionality"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <Image className="inline h-4 w-4 mr-2" />
                    Logo URL
                  </label>
                  <input
                    type="url"
                    value={formData.logoUrl}
                    onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com/logo.png"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <Image className="inline h-4 w-4 mr-2" />
                    Screenshot 1 URL
                  </label>
                  <input
                    type="url"
                    value={formData.screenshotUrls[0]}
                    onChange={(e) => updateScreenshotUrl(0, e.target.value)}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com/screenshot1.png"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    <Image className="inline h-4 w-4 mr-2" />
                    Screenshot 2 URL
                  </label>
                  <input
                    type="url"
                    value={formData.screenshotUrls[1]}
                    onChange={(e) => updateScreenshotUrl(1, e.target.value)}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com/screenshot2.png"
                  />
                </div>

                <div className="md:col-span-2 flex space-x-4">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium shadow-lg hover:shadow-green-500/25 transition-all"
                  >
                    <Save className="h-5 w-5" />
                    <span>{editingApp ? 'Update App' : 'Add App'}</span>
                  </motion.button>
                  
                  <motion.button
                    type="button"
                    onClick={cancelEditing}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-xl font-medium transition-all"
                  >
                    <X className="h-5 w-5" />
                    <span>Cancel</span>
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
          >
            <div className="flex items-start space-x-4 mb-4">
              <img
                src={app.logoUrl || 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'}
                alt={app.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white truncate">{app.title}</h3>
                <p className="text-purple-200/70 text-sm mt-1 line-clamp-2">{app.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-purple-300 mb-4">
              <span>{app.downloads} downloads</span>
              <span>{app.createdAt.toLocaleDateString()}</span>
            </div>

            <motion.button
              onClick={() => startEditing(app)}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 rounded-lg font-medium transition-all"
            >
              <Edit2 className="h-4 w-4" />
              <span>Edit</span>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {apps.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">📱</div>
          <h3 className="text-xl font-semibold text-white mb-2">No apps yet</h3>
          <p className="text-purple-200/70">Add your first app to get started!</p>
        </motion.div>
      )}
    </div>
  );
};

export default AdminDashboard;