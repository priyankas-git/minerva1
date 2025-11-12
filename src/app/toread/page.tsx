'use client';

import { AppShell } from '@/components/app-shell';
import { BookCard } from '@/components/books/book-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useUserData } from '@/hooks/use-user-data';
import { useToast } from '@/hooks/use-toast';
import { Check, Bookmark } from 'lucide-react';
import Link from 'next/link';

export default function ToReadPage() {
  const { userData, markAsCompleted } = useUserData();
  const { toast } = useToast();

  const handleMarkAsFinished = (bookId: number) => {
    markAsCompleted(bookId);
    toast({
      title: "Book Finished!",
      description: "You're one step closer to your reading goal.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">To-Read List</h1>
        <p className="text-muted-foreground">
          Here are the books you&apos;re planning to read.
        </p>
      </div>

      <div className="mt-8">
        {userData.toRead.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {userData.toRead.map(book => (
              <div key={book.id} className="flex flex-col gap-2">
                <BookCard book={book} />
                <Button onClick={() => handleMarkAsFinished(book.id)}>
                  <Check className="mr-2 h-4 w-4" />
                  Mark as Finished
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 flex flex-col items-center">
            <Card className="max-w-md p-8 text-center">
                <Bookmark className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="font-headline text-2xl mt-4">Your To-Read List is Empty</h3>
                <p className="text-muted-foreground mt-2 mb-4">
                Explore recommendations and add some books to your list.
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
