import { notFound } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { books, authors, genres } from '@/lib/data';
import { BookDetailsClient } from '@/components/books/book-details-client';

interface BookPageProps {
  params: {
    id: string;
  };
}

export default function BookPage({ params }: BookPageProps) {
  const book = books.find(b => b.id === Number(params.id));

  if (!book) {
    notFound();
  }

  const author = authors.find(a => a.id === book.authorId);
  if (!author) {
    // This case should ideally not happen with consistent data
    notFound();
  }

  const bookGenres = genres.filter(g => book.genreIds.includes(g.id));

  return (
    <AppShell>
      <BookDetailsClient book={book} author={author} bookGenres={bookGenres} />
    </AppShell>
  );
}

// Generate static paths for all books
export async function generateStaticParams() {
  return books.map(book => ({
    id: String(book.id),
  }));
}
