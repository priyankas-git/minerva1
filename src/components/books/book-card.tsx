import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Book as BookType, Author as AuthorType } from '@/lib/types';
import { authors } from '@/lib/data';

interface BookCardProps {
  book: BookType;
}

export function BookCard({ book }: BookCardProps) {
  const author = authors.find(a => a.id === book.authorId);
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId);

  return (
    <Link href={`/books/${book.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
        <CardContent className="p-0 flex flex-col h-full">
          {coverImage && (
            <div className="aspect-[2/3] w-full relative">
              <Image
                src={coverImage.imageUrl}
                alt={`Cover of ${book.title}`}
                data-ai-hint={coverImage.imageHint}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>
          )}
          <div className="p-4 flex-grow flex flex-col">
            <h3 className="font-headline text-lg font-semibold leading-tight tracking-tight flex-grow">
              {book.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {author?.name || 'Unknown Author'}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
