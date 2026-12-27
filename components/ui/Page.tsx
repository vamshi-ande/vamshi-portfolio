import { ViewTransition, type ReactNode } from "react";

/** Every route's outer shell. The view transition closes the old page to a square and opens the new one. */
export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="frame" exit="frame" default="none">
      <main id="main" tabIndex={-1} className={`flex-1 outline-none ${className}`}>
        {children}
      </main>
    </ViewTransition>
  );
}
