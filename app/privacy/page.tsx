export default function PrivacyPage() {
  return (
    <div className="space-y-6 prose prose-sm max-w-none">
      <h1 className="text-xl font-bold text-gray-900">Privacy Policy</h1>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-gray-800">What we store</h2>
        <p className="text-sm text-gray-600">
          No Screen Breaks stores your preferences entirely in your browser using{" "}
          <code>localStorage</code>. This includes your recent activity history,
          favorites, and activity ratings (thumbs up/down). None of this data is
          transmitted to any server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-gray-800">No tracking</h2>
        <p className="text-sm text-gray-600">
          We do not use cookies, analytics scripts, or any third-party tracking.
          We do not collect names, ages, locations, or any personal information
          about you or your children.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-gray-800">Clearing your data</h2>
        <p className="text-sm text-gray-600">
          To clear all stored preferences, open your browser settings, navigate to
          Site Data or Storage, and clear data for this site.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-gray-800">Contact</h2>
        <p className="text-sm text-gray-600">
          Questions? Reach us at{" "}
          <a href="mailto:hello@noscreenbreaks.com" className="text-indigo-600">
            hello@noscreenbreaks.com
          </a>
        </p>
      </section>
    </div>
  );
}
