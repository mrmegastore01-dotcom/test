import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <p className="text-8xl md:text-9xl font-serif text-surface-container-high font-bold leading-none">
        404
      </p>
      <h1 className="text-3xl font-serif text-primary mt-4 mb-3">
        Page Not Found
      </h1>
      <p className="text-on-surface/50 font-body text-sm max-w-sm mb-10">
        The page you're looking for doesn't exist or has been moved. Let's get you back to the atelier.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
        <Link href="/collection/birthday-gifts" className="btn-secondary">
          Shop Collections
        </Link>
      </div>
    </div>
  );
}
