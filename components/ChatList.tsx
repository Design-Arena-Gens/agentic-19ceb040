'use client';

import { Chat, User } from '@/types';
import { Search, Menu, Plus, Pin, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

interface ChatListProps {
  chats: Chat[];
  onSelectChat: (chat: Chat) => void;
  currentUser: User;
  onShowProfile: () => void;
}

export default function ChatList({ chats, onSelectChat, currentUser, onShowProfile }: ChatListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const filteredChats = chats.filter((chat) => {
    const name = chat.name || chat.participants[0]?.name || '';
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex flex-col h-full bg-white/80 backdrop-blur-lg">
      {/* Header */}
      <div className="gradient-primary p-4 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={onShowProfile}
              className="text-4xl hover:scale-110 transition-transform active:scale-95"
            >
              {currentUser.avatar}
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white font-poppins">ChatVerse</h1>
              <p className="text-xs text-blue-100">Connect with everyone</p>
            </div>
          </div>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-white/20 rounded-full transition-colors active:scale-95"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 text-slate-800 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <div className="text-4xl mb-2">🔍</div>
            <p>No chats found</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredChats.map((chat, index) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                onClick={() => onSelectChat(chat)}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      {/* New Chat FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 gradient-accent rounded-full shadow-glow-accent flex items-center justify-center z-10"
      >
        <Plus className="w-6 h-6 text-white" />
      </motion.button>
    </div>
  );
}

function ChatItem({ chat, onClick, index }: { chat: Chat; onClick: () => void; index: number }) {
  const participant = chat.participants[0];
  const displayName = chat.name || participant?.name || 'Unknown';
  const displayAvatar = chat.avatar || participant?.avatar || '👤';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onClick={onClick}
      className="flex items-center space-x-3 p-4 hover:bg-blue-50/50 cursor-pointer transition-colors active:bg-blue-100/50 relative"
    >
      {/* Avatar with status */}
      <div className="relative flex-shrink-0">
        <div className="text-4xl">{displayAvatar}</div>
        {participant?.status === 'online' && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        )}
        {participant?.status === 'away' && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white"></div>
        )}
      </div>

      {/* Chat Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-slate-800 truncate">{displayName}</h3>
            {chat.pinned && <Pin className="w-3 h-3 text-blue-500" />}
            {chat.muted && <VolumeX className="w-3 h-3 text-slate-400" />}
          </div>
          <span className="text-xs text-slate-500 flex-shrink-0">
            {formatDistanceToNow(chat.lastMessageTime, { addSuffix: false })}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600 truncate">{chat.lastMessage}</p>
          {chat.unreadCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center ml-2 flex-shrink-0"
            >
              <span className="text-xs text-white font-semibold">{chat.unreadCount}</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
