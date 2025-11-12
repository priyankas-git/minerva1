import type { Book, Author, Genre, FictionalCharacter, Challenge } from './types';
import { Bookworm, Film, Compass, Feather } from 'lucide-react';

export const genres: Genre[] = [
  { id: 1, name: 'Classic' },
  { id: 2, name: 'Drama' },
  { id: 3, name: 'Fantasy' },
  { id: 4, name: 'Romance' },
  { id: 5, name: 'Biography' },
  { id: 6, name: 'Mystery' },
  { id: 7, name: 'Dystopian' },
  { id: 8, name: 'Science Fiction' },
];

export const authors: Author[] = [
  { id: 1, name: 'F. Scott Fitzgerald' },
  { id: 2, name: 'Jane Austen' },
  { id: 3, name: 'J.K. Rowling' },
  { id: 4, name: 'Rick Riordan' },
  { id: 5, name: 'Suzanne Collins' },
  { id: 6, name: 'Arthur Conan Doyle' },
  { id: 7, name: 'George Orwell' },
  { id: 8, name: 'Walter Isaacson' },
];

export const books: Book[] = [
  {
    id: 1,
    title: 'The Great Gatsby',
    authorId: 1,
    coverImageId: 'great-gatsby',
    rating: 4.3,
    publishedYear: 1925,
    genreIds: [1, 2],
    moods: ['Happy', 'Sad'],
    isAdaptation: true,
  },
  {
    id: 2,
    title: 'Pride and Prejudice',
    authorId: 2,
    coverImageId: 'pride-prejudice',
    rating: 4.8,
    publishedYear: 1813,
    genreIds: [1, 4, 2],
    moods: ['Happy'],
    isAdaptation: true,
  },
  {
    id: 3,
    title: 'Harry Potter and the Sorcerer\'s Stone',
    authorId: 3,
    coverImageId: 'harry-potter-sorcerer',
    rating: 4.9,
    publishedYear: 1997,
    genreIds: [3],
    moods: ['Happy', 'Adventurous'],
    isAdaptation: true,
  },
  {
    id: 4,
    title: 'The Lightning Thief',
    authorId: 4,
    coverImageId: 'lightning-thief',
    rating: 4.7,
    publishedYear: 2005,
    genreIds: [3],
    moods: ['Happy', 'Adventurous'],
    isAdaptation: true,
  },
  {
    id: 5,
    title: 'The Hunger Games',
    authorId: 5,
    coverImageId: 'hunger-games',
    rating: 4.6,
    publishedYear: 2008,
    genreIds: [7, 8],
    moods: ['Adventurous'],
    isAdaptation: true,
  },
  {
    id: 6,
    title: 'A Study in Scarlet',
    authorId: 6,
    coverImageId: 'study-scarlet',
    rating: 4.5,
    publishedYear: 1887,
    genreIds: [1, 6],
    moods: ['Curious'],
    isAdaptation: false,
  },
  {
    id: 7,
    title: '1984',
    authorId: 7,
    coverImageId: '1984',
    rating: 4.7,
    publishedYear: 1949,
    genreIds: [1, 7, 8],
    moods: ['Adventurous', 'Curious'],
    isAdaptation: true,
  },
  {
    id: 8,
    title: 'Steve Jobs',
    authorId: 8,
    coverImageId: 'steve-jobs',
    rating: 4.6,
    publishedYear: 2011,
    genreIds: [5],
    moods: ['Sad', 'Curious'],
    isAdaptation: true,
  },
];

export const fictionalCharacters: FictionalCharacter[] = [
  { id: 1, name: 'Harry Potter' },
  { id: 2, name: 'Percy Jackson' },
  { id: 3, name: 'Katniss Everdeen' },
  { id: 4, name: 'Sherlock Holmes' },
  { id: 5, name: 'Elizabeth Bennet' },
];

export const challenges: Challenge[] = [
    {
        id: 1,
        title: 'Bookworm',
        description: 'Read 3 books.',
        goal: 3,
        badgeIcon: Bookworm,
    },
    {
        id: 2,
        title: 'Cinephile',
        description: 'Read a book that was adapted into a movie.',
        goal: 1, // Special check will be needed for this one
        badgeIcon: Film,
    },
    {
        id: 3,
        title: 'Genre Explorer',
        description: 'Read books from 3 different genres.',
        goal: 3, // Special check will be needed
        badgeIcon: Compass,
    },
    {
        id: 4,
        title: 'Quick Start',
        description: 'Finish your first book.',
        goal: 1,
        badgeIcon: Feather,
    }
];
