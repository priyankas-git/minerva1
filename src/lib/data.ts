import type { Book, Author, Genre, FictionalCharacter, Challenge } from './types';
import { BookOpen, Film, Compass, Award } from 'lucide-react';

export const genres: Genre[] = [
  { id: 1, name: 'Classic' },
  { id: 2, name: 'Drama' },
  { id: 3, name: 'Fantasy' },
  { id: 4, name: 'Romance' },
  { id: 5, name: 'Biography' },
  { id: 6, name: 'Mystery' },
  { id: 7, name: 'Dystopian' },
  { id: 8, name: 'Science Fiction' },
  { id: 9, name: 'Thriller'},
  { id: 10, name: 'Horror'},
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
  { id: 9, name: 'Holly Jackson'},
  { id: 10, name: 'Agatha Christie'},
  { id: 11, name: 'Stephen King'},
  { id: 12, name: 'Veronica Roth'},
  { id: 13, name: 'Mary Shelley'},
  { id: 14, name: 'Ann Liang'},
  { id: 15, name: 'Freida McFadden'},
  { id: 16, name: 'Casey McQuinston',},
  { id: 17, name: 'Paulo Coelho' }, // The Alchemist
  { id: 18, name: 'Jennifer Lynn Barnes' }, // The Inheritance Games
  { id: 19, name: 'Karen M. McManus' }, // One of Us Is Lying
  { id: 20, name: 'Leigh Bardugo' }, // Shadow and Bone
  { id: 21, name: 'Alex Michaelides'},
  { id: 22, name: 'Delia Owens'},
  { id: 23, name: 'Louisa May Alcott'},
  { id: 24, name: 'C.S Lewis'},
  { id: 25, name: 'Dustin Thao' }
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
  {
    id: 9,
    title: 'Good Girl\'s Guide to Murder',
    authorId: 9,
    coverImageId: 'good-girls-guide',
    rating: 4.9,
    publishedYear: 2019,
    genreIds: [6, 9],
    moods: ['Sad', 'Curious'],
    isAdaptation: true,
  },
  {
    id: 10,
    title: 'Peril at End House',
    authorId: 10,
    coverImageId: 'peril-at-endhouse',
    rating: 4.7,
    publishedYear: 1936,
    genreIds: [6, 9],
    moods: ['Adventurous', 'Curious'],
    isAdaptation: false,
  },
  {
    id: 11,
    title: 'Murder on the Orient Express',
    authorId: 10,
    coverImageId: 'murder-on-the-orient-express',
    rating: 4.9,
    publishedYear: 1934,
    genreIds: [6, 9],
    moods: ['Adventurous', 'Curious'],
    isAdaptation: true,
  },
  {
  id: 12,
  title: 'It',
  authorId: 11, // Stephen King
  coverImageId: 'it',
  rating: 4.1,
  publishedYear: 1986,
  genreIds: [10, 3], // Horror + Fantasy
  moods: ['Sad', 'Curious'],
  isAdaptation: true,
  },
  {
  id: 13,
  title: 'The Dead Zone',
  authorId: 11,
  coverImageId: 'the-dead-zone',
  rating: 3.8,
  publishedYear: 1979,
  genreIds: [9, 8], // Thriller + Sci-Fi
  moods: ['Curious'],
  isAdaptation: true,
},
{
  id: 14,
  title: 'Frankenstein',
  authorId: 13, // Mary Shelley
  coverImageId: 'frankenstein',
  rating: 4.0,
  publishedYear: 1818,
  genreIds: [1, 10], // Classic + Horror
  moods: ['Sad', 'Curious'],
  isAdaptation: true,
},
{
  id: 15,
  title: 'Divergent',
  authorId: 12, // Veronica Roth
  coverImageId: 'divergent',
  rating: 3.9,
  publishedYear: 2011,
  genreIds: [7, 3], // Dystopian + Fantasy sci-fi world
  moods: ['Adventurous'],
  isAdaptation: true,
},
{
  id: 16,
  title: 'Five Survive',
  authorId: 9, // Holly Jackson
  coverImageId: 'five-survive',
  rating: 4.0,
  publishedYear: 2022,
  genreIds: [9], // Thriller
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 17,
  title: 'Not Quite Dead Yet',
  authorId: 9, // Holly Jackson
  coverImageId: 'not-quite-dead-yet',
  rating: 4.0,
  publishedYear: 2025,
  genreIds: [9],
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 18,
  title: "I Hope This Doesn't Find You",
  authorId: 14, // UPDATE if you have correct author
  coverImageId: 'i-hope-this-doesnt-find-you',
  rating: 3.7,
  publishedYear: 2023,
  genreIds: [2, 4], // Drama + Romance
  moods: ['Sad', 'Happy'],
  isAdaptation: false,
},
{
  id: 19,
  title: 'The Alchemist',
  authorId: 17, 
  coverImageId: 'the-alchemist',
  rating: 4.3,
  publishedYear: 2021,
  genreIds: [3, 4, 9], // Romance
  moods: ['Happy', 'Sad'],
  isAdaptation: true,
},
{
  id: 20,
  title: 'Red, White & Royal Blue',
  authorId: 16, // Casey McQuiston
  coverImageId: 'red-white-and-royal-blue',
  rating: 4.4,
  publishedYear: 2019,
  genreIds: [4],
  moods: ['Happy'],
  isAdaptation: true,
},
{
  id: 21,
  title: 'The Inheritance Games',
  authorId: 18, // Jennifer Lynn Barnes (add her to authors)
  coverImageId: 'the-inheritance-games',
  rating: 4.2,
  publishedYear: 2020,
  genreIds: [6, 9], // Mystery + Thriller
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 22,
  title: 'Never Lie',
  authorId: 15, // Freida McFadden
  coverImageId: 'never-lie',
  rating: 4.2,
  publishedYear: 2022,
  genreIds: [9],
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 23,
  title: 'The Housemaid',
  authorId: 15, // Freida McFadden
  coverImageId: 'the-housemaid',
  rating: 4.3,
  publishedYear: 2022,
  genreIds: [9],
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 24,
  title: 'One of Us Is Lying',
  authorId: 19, // Karen M. McManus — add her to authors
  coverImageId: 'one-of-us-is-lying',
  rating: 4.2,
  publishedYear: 2017,
  genreIds: [6, 9],
  moods: ['Curious'],
  isAdaptation: true,
},
{
  id: 25,
  title: 'Shadow and Bone',
  authorId: 20, // Leigh Bardugo — add her to authors
  coverImageId: 'shadow-and-bone',
  rating: 4.1,
  publishedYear: 2012,
  genreIds: [3], // Fantasy
  moods: ['Adventurous'],
  isAdaptation: true,
},
{
  id: 26,
  title: 'The Ballad of Songbirds and Snakes',
  authorId: 5, // Suzanne Collins
  coverImageId: 'ballad-of-songbirds-and-snakes',
  rating: 4.0,
  publishedYear: 2020,
  genreIds: [7], // Dystopian
  moods: ['Curious'],
  isAdaptation: true,
},
{
  id: 27,
  title: 'Sunrise on the Reaping',
  authorId: 5,
  coverImageId: 'sunrise-on-the-reaping',
  rating: 4.0,
  publishedYear: 2025,
  genreIds: [7],
  moods: ['Curious'],
  isAdaptation: false,
},
{
  id: 28,
  title: 'The Silent Patient',
  authorId: 21, // Alex Michaelides
  coverImageId: 'silent-patient',
  rating: 4.1,
  publishedYear: 2019,
  genreIds: [9],
  moods: ['Curious', 'Sad'],
  isAdaptation: false,
},
{
  id: 29,
  title: 'Where the Crawdads Sing',
  authorId: 22, // Delia Owens
  coverImageId: 'where-the-crawdads-sing',
  rating: 4.5,
  publishedYear: 2018,
  genreIds: [2, 6], // Drama + Mystery
  moods: ['Sad', 'Curious'],
  isAdaptation: true,
},
{
  id: 30,
  title: 'Little Women',
  authorId: 23, // Louisa May Alcott
  coverImageId: 'little-women',
  rating: 4.3,
  publishedYear: 1868,
  genreIds: [1, 2],
  moods: ['Happy', 'Sad'],
  isAdaptation: true,
},
{
  id: 31,
  title: 'The Chronicles of Narnia',
  authorId: 24, // C.S. Lewis
  coverImageId: 'chronicles-of-narnia',
  rating: 4.3,
  publishedYear: 1950,
  genreIds: [3, 1], // Fantasy + Classic
  moods: ['Adventurous', 'Happy'],
  isAdaptation: true,
},
{
  id: 32,
  title: 'The Adventures of Sherlock Holmes',
  authorId: 6, 
  coverImageId: 'sherlock-holmes',
  rating: 4.8,
  publishedYear: 1887,
  genreIds: [6, 9], // Fantasy + Classic
  moods: ['Adventurous', 'Curious'],
  isAdaptation: true,
},
{
  id: 33,
  title: 'The Reappearance of Rachel Price',
  authorId: 9, 
  coverImageId: 'rachel-price',
  rating: 4.8,
  publishedYear: 2024,
  genreIds: [6, 9], // Fantasy + Classic
  moods: ['Adventurous', 'Curious'],
  isAdaptation: false,
},
{
  id: 34,
  title: 'The Teacher',
  authorId: 15, 
  coverImageId: 'the-teacher',
  rating: 4.0,
  publishedYear: 2024,
  genreIds: [6, 9], // Fantasy + Classic
  moods: ['Adventurous', 'Curious'],
  isAdaptation: false,
},
{
  id: 35,
  title: 'You\'ve Reached Sam',
  authorId: 25, 
  coverImageId: 'sam',
  rating: 4.0,
  publishedYear: 2021,
  genreIds: [4], // Fantasy + Classic
  moods: ['Sad'],
  isAdaptation: false,
},
];

export const fictionalCharacters: FictionalCharacter[] = [
  { id: 1, name: 'Harry Potter' },
  { id: 2, name: 'Percy Jackson' },
  { id: 3, name: 'Katniss Everdeen' },
  { id: 4, name: 'Sherlock Holmes' },
];

export const challenges: Challenge[] = [
    {
        id: 1,
        title: 'Bookworm',
        description: 'Read 3 books.',
        goal: 3,
        badgeIcon: BookOpen,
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
        badgeIcon: Award,
    }
];
