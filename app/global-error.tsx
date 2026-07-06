"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // global-error replaces the root layout, so errors thrown here would
    // otherwise be lost. Log them explicitly.
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          <main className="flex w-full max-w-md flex-col items-center gap-6 px-8 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
              Something went wrong
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              A critical error occurred and the application could not recover.
            </p>
            {error.digest && (
              <p className="text-sm text-zinc-500 dark:text-zinc-500">
                Error reference: {error.digest}
              </p>
            )}
            <button
              type="button"
              onClick={() => reset()}
              className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            >
              Try again
            </button>
          </main>
        </div>
      </body>
    </html>
  );
}
