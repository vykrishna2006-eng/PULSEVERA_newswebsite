import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiBookmark, FiLogOut, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { CATEGORIES } from '../utils/categoryUtils';
import toast from 'react-hot-toast';
import api from '../api/axios';

export default function Profile() {
  const { user, logout, updatePreferences } = useAuth();
  const { bookmarks } = useBookmarks();
  const navigate = useNavigate();
  const [editName, setEditName] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [savingName, setSavingName] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">👤</div>
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Sign in to view profile</h2>
        <Link to="/login" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  const handleSaveName = async () => {
    if (!name.trim()) return;
    setSavingName(true);
    try {
      await api.put('/user/profile', { name });
      toast.success('Name updated!');
      setEditName(false);
    } catch {
      toast.error('Failed to update');
    } finally {
      setSavingName(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in space-y-6">
      {/* Profile Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="flex items-start gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-3xl font-black flex-shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            {editName ? (
              <div className="flex items-center gap-2 mb-1">
                <input value={name} onChange={e => setName(e.target.value)}
                  className="input-field text-lg font-bold py-1 w-48" />
                <button onClick={handleSaveName} disabled={savingName} className="btn-primary py-1.5 px-3 text-sm flex items-center gap-1">
                  <FiCheck className="w-4 h-4" /> Save
                </button>
                <button onClick={() => setEditName(false)} className="btn-secondary py-1.5 px-3 text-sm">Cancel</button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-black text-gray-900 dark:text-white">{user.name}</h1>
                <button onClick={() => setEditName(true)} className="text-xs text-primary-600 hover:underline">Edit</button>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
              <FiMail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <Link to="/bookmarks" className="flex items-center gap-1.5 text-primary-600 dark:text-primary-400 font-medium">
                <FiBookmark className="w-4 h-4" />
                {bookmarks.length} Bookmarks
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Category Preferences</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Select your preferred categories to personalize recommendations.
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => {
            const selected = user.preferences?.categories?.includes(cat.key);
            return (
              <button
                key={cat.key}
                onClick={() => {
                  const current = user.preferences?.categories || [];
                  const updated = selected
                    ? current.filter(c => c !== cat.key)
                    : [...current, cat.key];
                  updatePreferences({ ...user.preferences, categories: updated })
                    .catch(() => toast.error('Failed to update preferences'));
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all
                  ${selected ? 'bg-primary-600 text-white border-primary-600' : 'bg-gray-100 dark:bg-dark-border text-gray-600 dark:text-gray-400 border-transparent hover:border-primary-400'}`}
              >
                {cat.emoji} {cat.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
      >
        <FiLogOut className="w-5 h-5" />
        Sign Out
      </button>
    </div>
  );
}
