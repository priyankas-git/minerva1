"use client";

import React, { createContext, useState, ReactNode } from 'react';
import type { Book, ReadingLevel, Genre, Author } from '@/lib/types';
import { books as allBooks } from '@/lib/data';

interface UserData {
  readingLevel: ReadingLevel | null;
  preferredGenres: number[];
  preferredAuthors: number[];
  readingGoal: number;
  toRead: Book[];
  favorites: Book[];
  completedBooks: Book[];
}

interface UserDataContextType {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addToRead: (book: Book) => void;
  removeFromToRead: (bookId: number) => void;
  addFavorite: (book: Book) => void;
  removeFavorite: (bookId: number) => void;
  markAsCompleted: (bookId: number) => void;
  isFavorite: (bookId: number) => boolean;
  isInToRead: (bookId: number) => boolean;
}

export const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

export const UserDataProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<UserData>({
    readingLevel: null,
    preferredGenres: [],
    preferredAuthors: [],
    readingGoal: 10,
    toRead: allBooks.slice(0, 2), // Pre-populate with some books
    favorites: allBooks.slice(2, 3),
    completedBooks: [],
  });

  const addToRead = (book: Book) => {
    if (!userData.toRead.some(b => b.id === book.id)) {
      setUserData(prev => ({ ...prev, toRead: [...prev.toRead, book] }));
    }
  };

  const removeFromToRead = (bookId: number) => {
    setUserData(prev => ({ ...prev, toRead: prev.toRead.filter(b => b.id !== bookId) }));
  };

  const addFavorite = (book: Book) => {
    if (!userData.favorites.some(b => b.id === book.id)) {
      setUserData(prev => ({ ...prev, favorites: [...prev.favorites, book] }));
    }
  };

  const removeFavorite = (bookId: number) => {
    setUserData(prev => ({ ...prev, favorites: prev.favorites.filter(b => b.id !== bookId) }));
  };
  
  const markAsCompleted = (bookId: number) => {
    const bookToComplete = userData.toRead.find(b => b.id === bookId);
    if (bookToComplete && !userData.completedBooks.some(b => b.id === bookId)) {
      setUserData(prev => ({
        ...prev,
        toRead: prev.toRead.filter(b => b.id !== bookId),
        completedBooks: [...prev.completedBooks, bookToComplete],
      }));
    }
  };

  const isFavorite = (bookId: number) => userData.favorites.some(b => b.id === bookId);
  const isInToRead = (bookId: number) => userData.toRead.some(b => b.id === bookId);

  return (
    <UserDataContext.Provider value={{ userData, setUserData, addToRead, removeFromToRead, addFavorite, removeFavorite, markAsCompleted, isFavorite, isInToRead }}>
      {children}
    </UserDataContext.Provider>
  );
};
