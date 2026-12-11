"use client";

import { useState } from "react";

export const Chat = () => {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePromptChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok || !response.body) {
        setAnswer("Something went wrong.");
        return;
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        setAnswer((current) => current + value);
      }
    } catch {
      setAnswer((current) =>
        current ? `${current}\n\nThe connection was interrupted.` : "The connection was interrupted.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid max-w-2xl gap-4">
      <label htmlFor="prompt" className="text-sm font-medium text-ink">
        Your question
      </label>
      <textarea
        id="prompt"
        value={prompt}
        onChange={handlePromptChange}
        placeholder="Ask anything"
        disabled={loading}
        className="min-h-36 w-full resize-y rounded-lg border border-line bg-surface px-4 py-3.5 font-mono text-sm leading-normal text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={loading || !prompt.trim()}
        className="inline-flex h-11 w-fit cursor-pointer items-center justify-self-start rounded-md bg-button px-5 font-sans text-sm leading-none font-medium text-on-button shadow-none hover:enabled:bg-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:enabled:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:active:scale-100"
      >
        {loading ? "Answering…" : "Ask"}
      </button>
      <p
        className="m-0 font-sans leading-[1.6] whitespace-pre-wrap text-ink not-empty:mt-8 not-empty:border-t not-empty:border-line not-empty:pt-8"
        aria-live="polite"
        aria-busy={loading}
      >
        {answer}
      </p>
    </form>
  );
};
