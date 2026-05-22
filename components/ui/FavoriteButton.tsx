"use client";

type FavoriteButtonProps = {
  isFavorited: boolean;
  onToggle: () => void;
  size?: "sm" | "md";
};

export function FavoriteButton({ isFavorited, onToggle, size = "md" }: FavoriteButtonProps) {
  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
      className="p-1.5 rounded-full transition-colors hover:bg-gray-100"
    >
      <svg
        className={`${iconSize} transition-colors ${
          isFavorited ? "fill-rose-500 text-rose-500" : "fill-none text-gray-400"
        }`}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  );
}
