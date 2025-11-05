'use client';

import { useState, useEffect } from 'react';
import ChatList from '@/components/ChatList';
import ChatWindow from '@/components/ChatWindow';
import Profile from '@/components/Profile';
import { Chat, Message, User } from '@/types';
import { generateMockChats, generateMockMessages } from '@/utils/mockData';

export default function Home() {
  const [currentUser] = useState<User>({
    id: 'current-user',
    name: 'You',
    avatar: '😊',
    status: 'online',
    bio: 'Living my best life!',
  });

  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showProfile, setShowProfile] = useState(false);
  const [profileUser, setProfileUser] = useState<User | null>(null);

  useEffect(() => {
    // Initialize with mock data
    const mockChats = generateMockChats();
    setChats(mockChats);
  }, []);

  useEffect(() => {
    if (selectedChat) {
      const mockMessages = generateMockMessages(selectedChat.id, currentUser.id);
      setMessages(mockMessages);
    }
  }, [selectedChat, currentUser.id]);

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
    setShowProfile(false);
  };

  const handleSendMessage = (content: string) => {
    if (!selectedChat) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      chatId: selectedChat.id,
      senderId: currentUser.id,
      content,
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);

    // Update last message in chat
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? { ...chat, lastMessage: content, lastMessageTime: new Date() }
          : chat
      )
    );

    // Simulate reply after 2 seconds
    setTimeout(() => {
      const replyMessage: Message = {
        id: `msg-${Date.now()}-reply`,
        chatId: selectedChat.id,
        senderId: selectedChat.participants[0].id,
        content: getRandomReply(),
        timestamp: new Date(),
        status: 'delivered',
      };
      setMessages((prev) => [...prev, replyMessage]);

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === selectedChat.id
            ? { ...chat, lastMessage: replyMessage.content, lastMessageTime: new Date() }
            : chat
        )
      );
    }, 2000);
  };

  const handleShowProfile = (user: User) => {
    setProfileUser(user);
    setShowProfile(true);
  };

  const handleBack = () => {
    if (showProfile) {
      setShowProfile(false);
    } else {
      setSelectedChat(null);
    }
  };

  return (
    <main className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Mobile: Show one panel at a time */}
      <div className="flex w-full md:hidden">
        {!selectedChat && !showProfile && (
          <ChatList
            chats={chats}
            onSelectChat={handleSelectChat}
            currentUser={currentUser}
            onShowProfile={() => handleShowProfile(currentUser)}
          />
        )}
        {selectedChat && !showProfile && (
          <ChatWindow
            chat={selectedChat}
            messages={messages}
            currentUserId={currentUser.id}
            onSendMessage={handleSendMessage}
            onBack={handleBack}
            onShowProfile={() => handleShowProfile(selectedChat.participants[0])}
          />
        )}
        {showProfile && profileUser && (
          <Profile user={profileUser} onBack={handleBack} />
        )}
      </div>

      {/* Desktop: Show panels side by side */}
      <div className="hidden md:flex w-full">
        <div className="w-96 border-r border-slate-200">
          <ChatList
            chats={chats}
            onSelectChat={handleSelectChat}
            currentUser={currentUser}
            onShowProfile={() => handleShowProfile(currentUser)}
          />
        </div>
        <div className="flex-1 flex">
          {selectedChat && !showProfile && (
            <div className="flex-1">
              <ChatWindow
                chat={selectedChat}
                messages={messages}
                currentUserId={currentUser.id}
                onSendMessage={handleSendMessage}
                onShowProfile={() => handleShowProfile(selectedChat.participants[0])}
              />
            </div>
          )}
          {!selectedChat && !showProfile && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome to ChatVerse</h2>
                <p className="text-slate-600">Select a chat to start messaging</p>
              </div>
            </div>
          )}
          {showProfile && profileUser && (
            <div className="flex-1">
              <Profile user={profileUser} onBack={handleBack} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function getRandomReply(): string {
  const replies = [
    "That's interesting! Tell me more 😊",
    "I totally agree with you!",
    "Haha, that's funny! 😄",
    "Really? I didn't know that!",
    "Thanks for sharing!",
    "That sounds great!",
    "I'm thinking about it... 🤔",
    "Absolutely! Let's do it!",
    "That's a good point!",
    "I'll get back to you on that.",
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}
