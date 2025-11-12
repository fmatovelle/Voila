import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-voila-cream flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-display font-bold text-voila-red mb-4">404</h1>
        <p className="text-2xl font-display text-voila-text mb-8">
          Oops! This page went to the dog park.
        </p>
        <Link 
          href="/"
          className="inline-block px-8 py-4 bg-voila-red text-white font-display font-semibold rounded-full hover:bg-voila-red/90 transition-colors duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
