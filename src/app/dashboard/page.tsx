import { AppShell } from '@/components/app-shell';
import { BookGrid } from '@/components/books/book-grid';
import { books, authors, genres } from '@/lib/data';

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">Book Recommendations</h1>
        <p className="text-muted-foreground">
          Discover your next favorite book. Filter by mood, genre, or author.
        </p>
      </div>
      <div className="mt-8">
        <BookGrid allBooks={books} allAuthors={authors} allGenres={genres} />
      </div>
    </AppShell>
  );
}
