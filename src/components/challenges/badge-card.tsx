import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { Challenge } from '@/lib/types';

interface BadgeCardProps {
  challenge: Challenge;
  progress: number;
}

export function BadgeCard({ challenge, progress }: BadgeCardProps) {
  const isCompleted = progress >= challenge.goal;
  const progressPercent = Math.min((progress / challenge.goal) * 100, 100);
  const Icon = challenge.badgeIcon;

  return (
    <Card className={cn(
        "transition-all", 
        isCompleted ? "bg-accent/50 border-primary" : "bg-card"
    )}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <div className={cn(
            "p-3 rounded-full",
            isCompleted ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
        )}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{challenge.title}</CardTitle>
          <CardDescription>{challenge.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between text-sm text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{isCompleted ? 'Completed!' : `${progress} / ${challenge.goal}`}</span>
        </div>
        <Progress value={progressPercent} />
      </CardContent>
    </Card>
  );
}
