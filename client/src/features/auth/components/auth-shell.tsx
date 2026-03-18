import { Link } from "react-router-dom";
import { BrandMark } from "@/components/shared/brand-mark";
import type { PropsWithChildren } from "react";

export function AuthShell({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-5">
        <div className="flex justify-center">
          <Link to="/" className="rounded-2xl transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200">
            <BrandMark />
          </Link>
        </div>
        <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-soft backdrop-blur md:p-9">
          {children}
        </div>
      </div>
    </div>
  );
}
