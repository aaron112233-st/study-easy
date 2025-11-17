// This file will handle database connections when we integrate with Supabase or another database

export interface User {
  id: number;
  username: string;
  email: string;
  telegram_username?: string;
  university_name: string;
  created_at: string;
}

export interface Order {
  id: number;
  user_id: number;
  assignment_type: 'Essay' | 'Course Work' | 'Presentation';
  subject: string;
  page_count?: number;
  word_count?: number;
  deadline: string;
  instructions?: string;
  file_url?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'delivered';
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  order_id: number;
  user_id: number;
  message: string;
  is_admin: boolean;
  created_at: string;
}

// Mock data for development
export const mockUsers: Record<number, User> = {
  1: {
    id: 1,
    username: 'johndoe',
    email: 'john@example.com',
    telegram_username: '@johndoe',
    university_name: 'National University of Uzbekistan',
    created_at: '2025-01-15T10:00:00Z'
  }
};

export const mockOrders: Record<number, Order> = {
  1: {
    id: 1,
    user_id: 1,
    assignment_type: 'Essay',
    subject: 'History of Silk Road',
    page_count: 10,
    deadline: '2025-01-25T23:59:59Z',
    instructions: 'Please focus on the trade routes and cultural exchange',
    status: 'in_progress',
    created_at: '2025-01-15T10:00:00Z',
    updated_at: '2025-01-16T14:30:00Z'
  },
  2: {
    id: 2,
    user_id: 1,
    assignment_type: 'Presentation',
    subject: 'Modern Economics',
    deadline: '2025-02-01T23:59:59Z',
    status: 'pending',
    created_at: '2025-01-16T09:00:00Z',
    updated_at: '2025-01-16T09:00:00Z'
  }
};

export const mockMessages: Record<number, ChatMessage[]> = {
  1: [
    {
      id: 1,
      order_id: 1,
      user_id: 1,
      message: 'Hi! I need help with my essay on the Silk Road.',
      is_admin: false,
      created_at: '2025-01-15T10:05:00Z'
    },
    {
      id: 2,
      order_id: 1,
      user_id: 1,
      message: 'We will focus on the trade routes and cultural exchange as you mentioned.',
      is_admin: true,
      created_at: '2025-01-15T10:15:00Z'
    }
  ]
};
