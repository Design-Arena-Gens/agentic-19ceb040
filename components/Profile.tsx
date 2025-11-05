'use client';

import { User } from '@/types';
import { ArrowLeft, Phone, Video, Bell, Search, Star, Shield, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProfileProps {
  user: User;
  onBack: () => void;
}

export default function Profile({ user, onBack }: ProfileProps) {
  const menuItems = [
    { icon: Bell, label: 'Notifications', value: 'On', color: 'text-blue-500' },
    { icon: Star, label: 'Starred Messages', value: '24', color: 'text-yellow-500' },
    { icon: Search, label: 'Search in Chat', value: '', color: 'text-purple-500' },
    { icon: Shield, label: 'Privacy', value: '', color: 'text-green-500' },
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="gradient-primary p-4 shadow-lg">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white/20 rounded-full transition-colors active:scale-95 mb-4"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Avatar & Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl m-4 p-8 shadow-lg text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-8xl mb-4 inline-block"
          >
            {user.avatar}
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-800 mb-1">{user.name}</h2>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div
              className={`w-2 h-2 rounded-full ${
                user.status === 'online'
                  ? 'bg-green-500'
                  : user.status === 'away'
                  ? 'bg-yellow-500'
                  : 'bg-slate-400'
              }`}
            ></div>
            <span className="text-sm text-slate-600 capitalize">{user.status}</span>
          </div>
          {user.bio && <p className="text-slate-600 mb-6">{user.bio}</p>}

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center space-y-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-2xl text-white transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="text-xs font-medium">Call</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center space-y-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 rounded-2xl text-white transition-colors"
            >
              <Video className="w-5 h-5" />
              <span className="text-xs font-medium">Video</span>
            </motion.button>
          </div>
        </motion.div>

        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl mx-4 mb-4 p-6 shadow-lg"
        >
          <h3 className="text-sm font-semibold text-slate-500 uppercase mb-4">About</h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 mb-1">Bio</p>
              <p className="text-slate-800">{user.bio || 'No bio yet'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Phone</p>
              <p className="text-slate-800">+1 234 567 8900</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Username</p>
              <p className="text-slate-800">@{user.name.toLowerCase().replace(' ', '_')}</p>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl mx-4 mb-4 shadow-lg overflow-hidden"
        >
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              whileHover={{ backgroundColor: 'rgba(241, 245, 249, 0.5)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between p-4 border-b border-slate-100 last:border-b-0 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-xl bg-slate-50 ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-slate-800 font-medium">{item.label}</span>
              </div>
              {item.value && (
                <span className="text-sm text-slate-500">{item.value}</span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Media & Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl mx-4 mb-4 p-6 shadow-lg"
        >
          <h3 className="text-sm font-semibold text-slate-500 uppercase mb-4">Media & Links</h3>
          <div className="grid grid-cols-3 gap-2">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-gradient-to-br from-blue-200 to-purple-200 rounded-2xl cursor-pointer"
              ></motion.div>
            ))}
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl mx-4 mb-4 shadow-lg overflow-hidden"
        >
          <motion.button
            whileHover={{ backgroundColor: 'rgba(254, 242, 242, 0.5)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-between p-4 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-red-50 text-red-500">
                <LogOut className="w-5 h-5" />
              </div>
              <span className="text-red-600 font-medium">Block User</span>
            </div>
          </motion.button>
        </motion.div>

        <div className="h-4"></div>
      </div>
    </div>
  );
}
