import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-9xl font-bold text-primary">
        404
      </h1>

      <h2 className="text-3xl font-semibold text-foreground mt-4">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md">
        Sorry, the page you're looking for doesn't exist
        or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono hover:bg-accent transition"
      >
        Back to Home
      </Link>
    </main>
  );
}
