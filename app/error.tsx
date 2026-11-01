"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="min-h-screen flex flex-col items-center justify-center gap-5 px-6 text-center">
    <h1 className="text-2xl font-semibold">The portfolio couldn’t load just now.</h1>
    <p className="text-gray-400">Please try again in a moment.</p>
    <button className="btn-gradient px-5 py-3 rounded-xl" onClick={reset}>Try again</button>
  </main>;
}
