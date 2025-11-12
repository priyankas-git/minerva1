'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateAuthorBio } from '@/ai/flows/generate-author-bio';
import { Loader2 } from 'lucide-react';

interface AuthorBioTabProps {
  authorName: string;
}

export function AuthorBioTab({ authorName }: AuthorBioTabProps) {
  const [bio, setBio] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateAuthorBio({ authorName });
      if (result && result.bio) {
        setBio(result.bio);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate author bio. The AI model may be overloaded. Please try again later.',
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      {!bio && (
        <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
          <p className="mb-4 text-muted-foreground">Generate an AI-powered biography for this author.</p>
          <Button onClick={handleGenerate} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Bio'
            )}
          </Button>
        </div>
      )}
      {isPending && !bio && (
        <p className="text-muted-foreground text-center">Researching...</p>
      )}
      {bio && (
        <div className="prose prose-blue dark:prose-invert max-w-none">
          <p>{bio}</p>
        </div>
      )}
    </div>
  );
}
