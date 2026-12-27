import { Action } from "@/components/ui/Action";
import { Page } from "@/components/ui/Page";

export default function NotFound() {
  return (
    <Page>
      <section className="wrap flex min-h-svh flex-col justify-end pt-32 pb-16">
        <div aria-hidden className="mb-10 size-[22vmin] bg-lavender" />
        <h1 className="sans t1 max-w-[12em]">This frame is empty.</h1>
        <p className="lead mt-6 max-w-[28em]">The page doesn&apos;t exist, or it lived on my old site and didn&apos;t make the move.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Action href="/">Back to the start</Action>
          <Action href="/work">See my work</Action>
        </div>
      </section>
    </Page>
  );
}
