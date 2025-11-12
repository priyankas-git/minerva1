'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { genres, authors } from '@/lib/data';
import type { ReadingLevel } from '@/lib/types';
import Link from 'next/link';

const totalSteps = 3;

export function SignupForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((prev) => (prev < totalSteps ? prev + 1 : prev));
  const prevStep = () => setStep((prev) => (prev > 1 ? prev - 1 : prev));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle user registration here.
    // For this demo, we'll just redirect to the dashboard.
    router.push('/dashboard');
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
        <CardDescription>Join our community of readers. Step {step} of {totalSteps}.</CardDescription>
        <Progress value={(step / totalSteps) * 100} className="mt-2" />
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          {step === 1 && (
            <div className="grid gap-4 animate-in fade-in-0">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Jane Doe" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6 animate-in fade-in-0">
              <div className="grid gap-3">
                <Label>What is your reading level?</Label>
                <RadioGroup defaultValue="Intermediate">
                  {(['Beginner', 'Intermediate', 'Advanced'] as ReadingLevel[]).map(level => (
                    <div key={level} className="flex items-center space-x-2">
                      <RadioGroupItem value={level} id={`level-${level}`} />
                      <Label htmlFor={`level-${level}`}>{level}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reading-goal">Set a yearly reading goal</Label>
                <Input id="reading-goal" type="number" min="1" defaultValue="12" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-6 animate-in fade-in-0">
              <div className="grid gap-3">
                <Label>Which genres do you prefer?</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {genres.map(genre => (
                    <div key={genre.id} className="flex items-center space-x-2">
                      <Checkbox id={`genre-${genre.id}`} />
                      <Label htmlFor={`genre-${genre.id}`}>{genre.name}</Label>
                    </div>
                  ))}
                </div>
              </div>
               <div className="grid gap-3">
                <Label>Do you have any favorite authors?</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Select up to 3 authors" />
                    </SelectTrigger>
                    <SelectContent>
                        {authors.map(author => (
                            <SelectItem key={author.id} value={String(author.id)}>{author.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 1 ? (
            <Button variant="outline" type="button" onClick={prevStep}>
              Previous
            </Button>
          ) : <div></div>}
          
          {step < totalSteps ? (
            <Button type="button" onClick={nextStep}>
              Next
            </Button>
          ) : (
            <Button type="submit">
              Finish & Explore
            </Button>
          )}
        </CardFooter>
      </form>
       <div className="text-center text-sm pb-6">
            Already have an account?{' '}
            <Button variant="link" asChild className="p-0">
                <Link href="/login">
                Log In
                </Link>
            </Button>
        </div>
    </Card>
  );
}
