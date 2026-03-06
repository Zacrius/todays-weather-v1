type Props = {
  city: string;
  country: string;
  setCity: (v: string) => void;
  setCountry: (v: string) => void;
  onSearch: () => void;
  onClear: () => void;
  loading: boolean;
};

export default function SearchBar({
  city,
  country,
  setCity,
  setCountry,
  onSearch,
  onClear,
  loading,
}: Props) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end mb-6">
      <div className="flex-1">
        <label className="text-xs text-slate-700 dark:text-white/70">
          City
        </label>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g. Johor"
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/25 dark:bg-white/10 px-4 py-3 outline-none placeholder:text-slate-500 dark:placeholder:text-white/40 focus:border-white/70"
        />
      </div>

      <div className="flex-1">
        <label className="text-xs text-slate-700 dark:text-white/70">
          Country
        </label>
        <input
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="e.g. MY"
          className="mt-1 w-full rounded-2xl border border-white/40 bg-white/25 dark:bg-white/10 px-4 py-3 outline-none placeholder:text-slate-500 dark:placeholder:text-white/40 focus:border-white/70"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onSearch}
          disabled={loading}
          className="rounded-2xl bg-white/30 dark:bg-white/15 border border-white/40 dark:border-white/10 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:bg-white/40 disabled:opacity-60"
          type="button"
        >
          {loading ? "Searching..." : "Search"}
        </button>

        <button
          onClick={onClear}
          disabled={loading}
          className="rounded-2xl bg-white/30 dark:bg-white/15 border border-white/40 dark:border-white/10 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:bg-white/40 disabled:opacity-60"
          type="button"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
