import type { HistoryItem } from "../lib/types";
import { Search, Trash2 } from "lucide-react";
import { formatLocalTime } from "../lib/time";

type Props = {
  items: HistoryItem[];
  onSearchItem: (item: HistoryItem) => void;
  onDeleteItem: (id: string) => void;
};

export default function HistoryList({
  items,
  onSearchItem,
  onDeleteItem,
}: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-white/40 bg-white/25 dark:bg-white/10 p-3 md:p-6 text-center text-xs md:text-sm text-slate-700 dark:text-white/70">
        No Record
      </div>
    );
  }

  return (
    <ul className="space-y-3 list-none">
      {items.map((it) => (
        <li
          key={it.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-white/40 bg-white/25 dark:bg-white/10 px-2 md:px-4 py-2 md:py-4"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-medium">
                {it.city}, {it.country}
              </span>
            </div>
            <div className="text-xs text-slate-700/70 dark:text-white/60">
              {formatLocalTime(it.searchedAtIso)}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => onSearchItem(it)}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full border border-white/30 dark:border-white/10 bg-white/25 dark:bg-white/10 hover:bg-white/35 dark:hover:bg-white/15 backdrop-blur flex items-center justify-center"
              aria-label="Search again"
              title="Search again"
              type="button"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => onDeleteItem(it.id)}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full border border-white/30 dark:border-white/10 bg-white/25 dark:bg-white/10 hover:bg-white/35 dark:hover:bg-white/15 backdrop-blur flex items-center justify-center"
              aria-label="Delete record"
              title="Delete record"
              type="button"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
