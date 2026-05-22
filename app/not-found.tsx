import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-3 text-center">
      <p className="text-4xl">🤔</p>
      <p className="text-gray-700 font-medium">Page not found</p>
      <Link href="/" className="text-indigo-600 font-medium text-sm">
        ← Back home
      </Link>
    </div>
  );
}
