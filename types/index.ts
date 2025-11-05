export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  bio?: string;
  lastSeen?: Date;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'delivered' | 'read';
  replyTo?: string;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  type: 'image' | 'video' | 'file';
  url: string;
  name: string;
  size: number;
}

export interface Chat {
  id: string;
  type: 'private' | 'group';
  name?: string;
  participants: User[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  pinned?: boolean;
  muted?: boolean;
  avatar?: string;
}

export interface Reaction {
  emoji: string;
  users: string[];
}
