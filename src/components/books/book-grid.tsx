'use client';

import { useState, useMemo } from 'react';
import { BookCard } from './book-card';
import type { Book, Author, Genre, Mood } from '@/lib/types';
import { moodGenreMapping } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BookGridProps {
  allBooks: Book[];
  allAuthors: Author[];
  allGenres: Genre[];
}

const moods: Mood[] = ['Happy', 'Sad', 'Curious', 'Adventurous'];

export function BookGrid({ allBooks, allAuthors, allGenres }: BookGridProps) {
  const [moodFilter, setMoodFilter] = useState<string>('all');
  const [genreFilter, setGenreFilter] = useState<string>('all');
  const [authorFilter, setAuthorFilter] = useState<string>('all');

  const filteredBooks = useMemo(() => {
    return allBooks.filter(book => {
      const moodMatch = moodFilter === 'all' || book.moods.includes(moodFilter as Mood);
      const genreMatch = genreFilter === 'all' || book.genreIds.includes(Number(genreFilter));
      const authorMatch = authorFilter === 'all' || book.authorId === Number(authorFilter);
      
      let moodGenreMatch = true;
      if (moodFilter !== 'all') {
        const requiredGenreIds = moodGenreMapping[moodFilter as Mood];
        moodGenreMatch = requiredGenreIds.some(gid => book.genreIds.includes(gid));
      }

      return moodMatch && genreMatch && authorMatch && moodGenreMatch;
    });
  }, [allBooks, moodFilter, genreFilter, authorFilter]);

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Select value={moodFilter} onValueChange={setMoodFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by mood" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Moods</SelectItem>
            {moods.map(mood => (
              <SelectItem key={mood} value={mood}>{mood}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={genreFilter} onValueChange={setGenreFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {allGenres.map(genre => (
              <SelectItem key={genre.id} value={String(genre.id)}>{genre.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={authorFilter} onValueChange={setAuthorFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by author" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Authors</SelectItem>
            {allAuthors.map(author => (
              <SelectItem key={author.id} value={String(author.id)}>{author.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="font-headline text-2xl">No Books Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
