'use client';

import { Chat, Message } from '@/types';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Smile, Paperclip, Mic, Check, CheckCheck } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatWindowProps {
  chat: Chat;
  messages: Message[];
  currentUserId: string;
  onSendMessage: (content: string) => void;
  onBack?: () => void;
  onShowProfile?: () => void;
}

export default function ChatWindow({
  chat,
  messages,
  currentUserId,
  onSendMessage,
  onBack,
  onShowProfile,
}: ChatWindowProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const participant = chat.participants[0];
  const displayName = chat.name || participant?.name || 'Unknown';
  const displayAvatar = chat.avatar || participant?.avatar || '👤';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Simulate typing indicator
    if (messages.length > 0 && messages[messages.length - 1].senderId === currentUserId) {
      setIsTyping(true);
      const timer = setTimeout(() => setIsTyping(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [messages, currentUserId]);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputMessage(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50/30 via-purple-50/30 to-pink-50/30">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-lg shadow-sm border-b border-slate-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors active:scale-95 md:hidden"
              >
                <ArrowLeft className="w-5 h-5 text-slate-700" />
              </button>
            )}
            <button
              onClick={onShowProfile}
              className="flex items-center space-x-3 hover:bg-slate-100 rounded-lg p-2 -ml-2 transition-colors"
            >
              <div className="relative">
                <div className="text-3xl">{displayAvatar}</div>
                {participant?.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="text-left">
                <h2 className="font-semibold text-slate-800">{displayName}</h2>
                <p className="text-xs text-slate-500">
                  {participant?.status === 'online' ? 'Online' : 'Last seen recently'}
                </p>
              </div>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Phone className="w-5 h-5 text-slate-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Video className="w-5 h-5 text-slate-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <MoreVertical className="w-5 h-5 text-slate-700" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={message.senderId === currentUserId}
              showTimestamp={
                index === 0 ||
                message.timestamp.getTime() - messages[index - 1].timestamp.getTime() > 300000
              }
            />
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center space-x-2"
          >
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white/90 backdrop-blur-lg border-t border-slate-200 p-4">
        <div className="flex items-end space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0"
          >
            <Smile className="w-6 h-6 text-slate-600" />
          </motion.button>

          <div className="flex-1 bg-slate-100 rounded-3xl px-4 py-2 flex items-end space-x-2">
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              rows={1}
              className="flex-1 bg-transparent resize-none outline-none text-slate-800 placeholder-slate-500 max-h-[120px]"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-1 hover:bg-slate-200 rounded-full transition-colors flex-shrink-0"
            >
              <Paperclip className="w-5 h-5 text-slate-600" />
            </motion.button>
          </div>

          {inputMessage.trim() ? (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSend}
              className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-glow flex-shrink-0"
            >
              <Send className="w-5 h-5 text-white ml-0.5" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center shadow-glow-accent flex-shrink-0"
            >
              <Mic className="w-5 h-5 text-white" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  isOwn,
  showTimestamp,
}: {
  message: Message;
  isOwn: boolean;
  showTimestamp: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
    >
      {showTimestamp && (
        <div className="text-xs text-slate-500 mb-2 px-2">
          {format(message.timestamp, 'MMM d, h:mm a')}
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
          isOwn
            ? 'gradient-primary text-white rounded-br-sm'
            : 'bg-white text-slate-800 rounded-bl-sm'
        }`}
      >
        <p className="text-sm leading-relaxed break-words">{message.content}</p>
        <div className={`flex items-center justify-end space-x-1 mt-1`}>
          <span className={`text-xs ${isOwn ? 'text-blue-100' : 'text-slate-400'}`}>
            {format(message.timestamp, 'h:mm a')}
          </span>
          {isOwn && (
            <div className="text-blue-100">
              {message.status === 'read' ? (
                <CheckCheck className="w-4 h-4" />
              ) : message.status === 'delivered' ? (
                <CheckCheck className="w-4 h-4 opacity-60" />
              ) : (
                <Check className="w-4 h-4 opacity-60" />
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
