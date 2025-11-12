import { SignupFormClient } from '@/components/auth/signup-form-client';
import { Logo } from '@/components/logo';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-4 mb-8">
        <Logo className="h-16 w-16 text-primary" />
        <h1 className="font-headline text-4xl font-bold">Join Minerva Reads</h1>
      </div>
      <SignupFormClient />
    </div>
  );
}
