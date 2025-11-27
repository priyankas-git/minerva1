import { cn } from "@/lib/utils";
import Image from "next/image";
import logo from "./logo.png"; // same folder, so just "./logo.png"

export const Logo = ({ className }: { className?: string }) => (
  <Image
    src={logo}
    alt="Logo"
    width={450}     // adjust to your preferred size
    height={450}
    className={cn("w-8 h-8", className)}
  />
);
