'use client';

import { AppShell } from '@/components/app-shell';
import { BookCard } from '@/components/books/book-card';
import { useUserData } from '@/hooks/use-user-data';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const { userData } = useUserData();

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">Favorite Books</h1>
        <p className="text-muted-foreground">
          A collection of the books you love the most.
        </p>
      </div>

      <div className="mt-8">
        {userData.favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {userData.favorites.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 flex flex-col items-center">
            <Card className="max-w-md p-8 text-center">
                <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="font-headline text-2xl mt-4">No Favorites Yet</h3>
                <p className="text-muted-foreground mt-2 mb-4">
                Mark books you love as favorites to see them here.
                </p>
                <Button asChild>
                    <Link href="/dashboard">Find Books</Link>
                </Button>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
