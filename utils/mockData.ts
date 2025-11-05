import { Chat, Message, User } from '@/types';

const avatars = ['😊', '🎨', '🚀', '🌟', '🎮', '📚', '🎵', '⚡', '🌈', '🔥', '💎', '🌺', '🦄', '🐱', '🦊'];
const names = [
  'Alex Johnson', 'Sam Wilson', 'Jordan Lee', 'Casey Brown', 'Morgan Taylor',
  'Riley Smith', 'Avery Davis', 'Quinn Martinez', 'Skylar Anderson', 'Rowan Garcia',
  'Cameron Rodriguez', 'Parker Williams', 'Emerson Jones', 'Dakota Miller', 'Sage White'
];

const sampleMessages = [
  "Hey! How are you doing?",
  "Did you see the latest update?",
  "That's awesome! 🎉",
  "Let's catch up soon!",
  "Working on something exciting?",
  "Can't wait to hear about it!",
  "Thanks for the help earlier!",
  "See you tomorrow!",
  "This is so cool! 😄",
  "Great job on the project!",
  "Want to grab coffee later?",
  "Check out this link!",
  "LOL that's hilarious 😂",
  "Missing the good old days",
  "Let's plan something fun!",
];

export function generateMockChats(): Chat[] {
  const chats: Chat[] = [];
  const now = new Date();

  for (let i = 0; i < 15; i++) {
    const user: User = {
      id: `user-${i}`,
      name: names[i],
      avatar: avatars[i],
      status: i % 3 === 0 ? 'online' : i % 3 === 1 ? 'away' : 'offline',
      bio: 'Love chatting on ChatVerse!',
      lastSeen: new Date(now.getTime() - Math.random() * 86400000),
    };

    const lastMessageTime = new Date(now.getTime() - Math.random() * 172800000);

    chats.push({
      id: `chat-${i}`,
      type: 'private',
      participants: [user],
      lastMessage: sampleMessages[Math.floor(Math.random() * sampleMessages.length)],
      lastMessageTime,
      unreadCount: Math.floor(Math.random() * 5),
      pinned: i < 2,
    });
  }

  // Sort by pinned first, then by time
  return chats.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return b.lastMessageTime.getTime() - a.lastMessageTime.getTime();
  });
}

export function generateMockMessages(chatId: string, currentUserId: string): Message[] {
  const messages: Message[] = [];
  const now = new Date();
  const otherUserId = chatId.replace('chat-', 'user-');

  const messageCount = 10 + Math.floor(Math.random() * 10);

  for (let i = 0; i < messageCount; i++) {
    const isFromCurrentUser = Math.random() > 0.5;
    const timestamp = new Date(now.getTime() - (messageCount - i) * 300000);

    messages.push({
      id: `msg-${chatId}-${i}`,
      chatId,
      senderId: isFromCurrentUser ? currentUserId : otherUserId,
      content: sampleMessages[Math.floor(Math.random() * sampleMessages.length)],
      timestamp,
      status: isFromCurrentUser
        ? ['sent', 'delivered', 'read'][Math.floor(Math.random() * 3)] as any
        : 'read',
    });
  }

  return messages;
}
