'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateBookDescription } from '@/ai/flows/generate-book-description';
import { Loader2 } from 'lucide-react';

interface BookDescriptionTabProps {
  bookTitle: string;
}

export function BookDescriptionTab({ bookTitle }: BookDescriptionTabProps) {
  const [description, setDescription] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateBookDescription({ bookTitle });
      if (result && result.bookDescription) {
        setDescription(result.bookDescription);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate book description. The AI model may be overloaded. Please try again later.',
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      {!description && (
        <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
          <p className="mb-4 text-muted-foreground">Generate an AI-powered summary for this book.</p>
          <Button onClick={handleGenerate} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Description'
            )}
          </Button>
        </div>
      )}
      {isPending && !description && (
        <p className="text-muted-foreground text-center">Thinking...</p>
      )}
      {description && (
        <div className="prose prose-blue dark:prose-invert max-w-none">
          <p>{description}</p>
        </div>
      )}
    </div>
  );
}
