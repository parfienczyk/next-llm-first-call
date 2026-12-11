# My first LLM call in Next.js

A text box, a button and an answer from Claude that appears word by word.
One request, no chat history, no tools — just the pipe from the browser to the model and back.

Companion code for the note [My first LLM call in Next.js](https://parfienczyk.pl/notes/first-llm-call-in-nextjs).

## Run it

```bash
pnpm install
cp .env.example .env.local   # put your Anthropic API key there
pnpm dev
```

Open http://localhost:3000.

> Set a monthly spend limit in the Anthropic Console before you start. Every request costs money.

## Where to look

- `src/app/api/chat/route.ts` — Route Handler that calls the model and streams plain text back.
- `src/app/chat.tsx` — client component that reads the stream and renders it.

## Not production-ready

The endpoint has no auth and no rate limiting. Anyone who can reach it can spend your money.
Run it locally only.
