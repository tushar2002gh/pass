// Extend NextAuth types for session.user
import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
    } & DefaultSession['user'];
  }
}

export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface VaultItem {
  id: string;
  userId: string;
  title: string;
  username: string;
  password: string;
  url: string;
  notes: string;
  encryptedData: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PasswordGeneratorOptions {
  length: number;
  includeNumbers: boolean;
  includeSymbols: boolean;
  includeUppercase: boolean;
  includeLowercase: boolean;
  excludeLookalikes: boolean;
}

export interface SessionUser {
  id: string;
  email: string;
}
