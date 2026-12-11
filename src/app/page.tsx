import { Chat } from "./chat";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24 motion-safe:animate-[rise_600ms_cubic-bezier(0.16,1,0.3,1)_both]">
      <h1 className="mb-4 font-serif text-[2.75rem] leading-[1.1] font-normal tracking-[-0.03em] text-ink">
        Ask Claude
      </h1>
      <p className="mb-12 max-w-xl text-muted">
        A text box, a button, and an answer from Claude, streamed word by word.
      </p>
      <Chat />
    </main>
  );
}
