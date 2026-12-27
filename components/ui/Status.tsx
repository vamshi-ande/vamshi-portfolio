import type { Status as S } from "@/lib/types";

export function Status({ s, children, className = "" }: { s: S; children?: string; className?: string }) {
  return (
    <span className={`status ${className}`} data-s={s}>
      <i aria-hidden />
      {children ?? s}
    </span>
  );
}
