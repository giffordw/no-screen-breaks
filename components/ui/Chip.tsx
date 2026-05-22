"use client";

type ChipVariant = "preset" | "filter" | "location";

type ChipProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  emoji?: string;
  variant?: ChipVariant;
};

export function Chip({ label, selected, onClick, emoji, variant = "filter" }: ChipProps) {
  const base =
    "inline-flex items-center gap-1 rounded-full border font-medium transition-colors cursor-pointer select-none";
  const sizes =
    variant === "preset"
      ? "px-4 py-2 text-sm"
      : variant === "location"
      ? "px-3 py-1.5 text-sm"
      : "px-3 py-1.5 text-sm";
  const colors = selected
    ? "bg-indigo-600 border-indigo-600 text-white"
    : "bg-white border-gray-300 text-gray-700 hover:border-indigo-400 hover:text-indigo-600";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${sizes} ${colors}`}
      aria-pressed={selected}
    >
      {emoji && <span>{emoji}</span>}
      {label}
    </button>
  );
}
