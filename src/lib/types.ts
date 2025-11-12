export type ReadingLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type Mood = 'Happy' | 'Sad' | 'Curious' | 'Adventurous';

export type Genre = {
  id: number;
  name: string;
};

export type Author = {
  id: number;
  name: string;
};

export type Book = {
  id: number;
  title: string;
  authorId: number;
  coverImageId: string;
  rating: number;
  publishedYear: number;
  genreIds: number[];
  moods: Mood[];
  isAdaptation: boolean;
};

export type FictionalCharacter = {
  id: number;
  name: string;
};

export type Challenge = {
  id: number;
  title: string;
  description: string;
  goal: number;
  badgeIcon: React.ComponentType<{ className?: string }>;
};

// Maps moods to specific genres for recommendation logic
export const moodGenreMapping: Record<Mood, number[]> = {
  Happy: [3, 2, 4], // Fantasy, Drama, Romance
  Sad: [5], // Biographies
  Curious: [6], // Murder Mystery
  Adventurous: [7], // Dystopian
};
