import { AppShell } from '@/components/app-shell';
import { BookCard } from '@/components/books/book-card';
import { books } from '@/lib/data';

export default function AdaptationsPage() {
  const adaptationBooks = books.filter(book => book.isAdaptation);

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">Book-to-Screen Adaptations</h1>
        <p className="text-muted-foreground">
          Discover books that have made their way to the big screen.
        </p>
      </div>
      
      <div className="mt-8">
        {adaptationBooks.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {adaptationBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="font-headline text-2xl">No Adaptations Found</h3>
            <p className="text-muted-foreground mt-2">Check back later for more book-to-screen adaptations.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
