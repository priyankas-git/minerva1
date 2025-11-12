import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Logo } from '@/components/logo';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'landing-hero');

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-8">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover -z-10 brightness-[0.7]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0"></div>

      <div className="z-10 flex flex-col items-center text-center text-primary-foreground">
        <Card className="bg-background/80 backdrop-blur-sm max-w-2xl">
          <CardHeader className="flex flex-col items-center gap-4">
            <Logo className="h-20 w-20 text-primary" />
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground">
              Minerva Reads
            </h1>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <p className="max-w-prose text-lg text-muted-foreground">
              Your personal guide to the world of literature. Discover books tailored to your mood, chat with your favorite characters, and conquer reading challenges.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/login">Log In</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
