"use client";

import Link from "next/link";

export default function Error({ reset }) {
    return (
        <main className="velhu-shell flex min-h-screen items-center justify-center px-5 text-center text-white">
            <div className="glass-card max-w-lg p-8">
                <span className="mx-auto mb-5 grid h-32 w-32 place-items-center rounded-full border border-white/30 bg-white/95 shadow-[0_12px_32px_rgba(2,6,23,.35)]">
                    <img
                        src="/velhu-logo.avif"
                        alt="VELHU Logo"
                        width={112}
                        height={112}
                        loading="eager"
                        decoding="async"
                        onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/velhu-logo.avif"; }}
                        className="h-28 w-28 object-contain"
                    />
                </span>
                <h1 className="text-3xl font-black">Something went wrong</h1>
                <p className="mt-3 text-sm leading-6 text-slate-200/75">
                    VELHU could not load this page. Please try again.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={reset} className="btn-primary">Try Again</button>
                    <Link href="/" className="btn-glass">Go Home</Link>
                </div>
            </div>
        </main>
    );
}
