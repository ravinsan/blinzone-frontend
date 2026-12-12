import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
      <div className="relative flex items-center justify-center">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        <Image
          src={siteConfig.icon}
          alt={siteConfig.name}
          width={360}
          height={258}
          className="absolute h-7 w-auto"
        />
      </div>
      <p className="text-xs font-medium text-zinc-500 animate-pulse">
        Loading {siteConfig.name}...
      </p>
    </div>
  );
}
