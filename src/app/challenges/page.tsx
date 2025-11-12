'use client';

import { AppShell } from '@/components/app-shell';
import { useUserData } from '@/hooks/use-user-data';
import { challenges } from '@/lib/data';
import { BadgeCard } from '@/components/challenges/badge-card';
import { useMemo } from 'react';
import type { Challenge } from '@/lib/types';

export default function ChallengesPage() {
  const { userData } = useUserData();
  const { completedBooks } = userData;

  const progressData = useMemo(() => {
    return challenges.map(challenge => {
      let progress = 0;
      switch (challenge.id) {
        case 1: // Bookworm: Read 3 books
        case 4: // Quick Start: Finish your first book
          progress = completedBooks.length;
          break;
        case 2: // Cinephile: Read a book adapted into a movie
          progress = completedBooks.filter(b => b.isAdaptation).length;
          break;
        case 3: // Genre Explorer: Read from 3 different genres
          const uniqueGenres = new Set(completedBooks.flatMap(b => b.genreIds));
          progress = uniqueGenres.size;
          break;
        default:
          progress = 0;
      }
      return { ...challenge, progress };
    });
  }, [completedBooks]);

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">Reading Challenges</h1>
        <p className="text-muted-foreground">
          Earn badges and celebrate your reading journey by completing challenges.
        </p>
      </div>
      <div className="mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {progressData.map(challengeWithProgress => (
            <BadgeCard
              key={challengeWithProgress.id}
              challenge={challengeWithProgress}
              progress={challengeWithProgress.progress}
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
