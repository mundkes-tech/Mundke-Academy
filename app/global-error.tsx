"use client";

/** Last-resort error page, shown if the root layout itself fails. Uses inline styles only. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ margin: 0, background: "#FBFAF7", color: "#14213D", fontFamily: "Georgia, serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto", padding: "96px 24px" }}>
          <h1 style={{ fontSize: 36, fontWeight: 500, margin: 0 }}>Something went wrong</h1>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, lineHeight: 1.6 }}>
            The website could not be loaded. Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 16, minHeight: 48, padding: "0 20px", border: 0, borderRadius: 6, background: "#C2542D", color: "#fff", fontSize: 16, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
