import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#dcebf2]">

      {/* LEFT SIDE — BIG LOGO */}
      <div className="flex flex-col items-center justify-center p-10">
        <h1 className="font-headline text-5xl font-bold text-gray-800 mb-6">
          Welcome to Minerva
        </h1>
        <Logo className="w-90 h-90 mb-6" />
        
      </div>

      {/* RIGHT SIDE — LOGIN FORM */}
      <div className="flex items-center justify-center p-4">
        <LoginForm />
      </div>
    </div>
  );
}
