'use client';

import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUserData } from '@/hooks/use-user-data';
import { useToast } from '@/hooks/use-toast';
import { BookDescriptionTab } from './book-description-tab';
import { AuthorBioTab } from './author-bio-tab';
import type { Book, Author, Genre } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, Bookmark, Heart } from 'lucide-react';

interface BookDetailsClientProps {
  book: Book;
  author: Author;
  bookGenres: Genre[];
}

export function BookDetailsClient({ book, author, bookGenres }: BookDetailsClientProps) {
  const { addFavorite, removeFavorite, isFavorite, addToRead, isInToRead } = useUserData();
  const { toast } = useToast();
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId);

  const handleFavoriteToggle = () => {
    if (isFavorite(book.id)) {
      removeFavorite(book.id);
      toast({ title: 'Removed from favorites' });
    } else {
      addFavorite(book);
      toast({ title: 'Added to favorites!' });
    }
  };

  const handleToReadToggle = () => {
    if (isInToRead(book.id)) {
      toast({ title: 'Already in your To-Read list.' });
    } else {
      addToRead(book);
      toast({ title: 'Added to your To-Read list!' });
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
      <div className="md:col-span-1 space-y-6">
        {coverImage && (
          <div className="aspect-[2/3] w-full relative rounded-lg overflow-hidden shadow-lg">
            <Image
              src={coverImage.imageUrl}
              alt={`Cover of ${book.title}`}
              data-ai-hint={coverImage.imageHint}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        )}
        <div className="space-y-2">
          <Button onClick={handleToReadToggle} className="w-full" disabled={isInToRead(book.id)}>
            <Bookmark className="mr-2 h-4 w-4" />
            {isInToRead(book.id) ? 'In To-Read List' : 'Add to To-Read'}
          </Button>
          <Button onClick={handleFavoriteToggle} variant="secondary" className="w-full">
            <Heart className={`mr-2 h-4 w-4 ${isFavorite(book.id) ? 'fill-current text-red-500' : ''}`} />
            {isFavorite(book.id) ? 'Remove from Favorites' : 'Add to Favorites'}
          </Button>
        </div>
      </div>
      <div className="md:col-span-2">
        <h1 className="font-headline text-4xl font-bold tracking-tight">{book.title}</h1>
        <p className="text-xl text-muted-foreground mt-2">by {author.name}</p>
        
        <div className="flex items-center gap-4 mt-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>{book.rating.toFixed(1)}</span>
          </div>
          <span>&bull;</span>
          <span>{book.publishedYear}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {bookGenres.map(genre => (
            <Badge key={genre.id} variant="secondary">{genre.name}</Badge>
          ))}
          {book.isAdaptation && <Badge>Adapted to Movie</Badge>}
        </div>

        <Tabs defaultValue="description" className="mt-8">
          <TabsList>
            <TabsTrigger value="description">About the Book</TabsTrigger>
            <TabsTrigger value="author">About the Author</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-4">
            <BookDescriptionTab bookTitle={book.title} />
          </TabsContent>
          <TabsContent value="author" className="mt-4">
            <AuthorBioTab authorName={author.name} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
