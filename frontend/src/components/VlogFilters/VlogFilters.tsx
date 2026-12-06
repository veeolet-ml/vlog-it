import { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import { useList } from "../../hooks/useList";

export type Tag = {
  _id: string;
  name: string;
};

type VlogFiltersProps = {
  selectedTags: Tag[];
  onChange: (tags: Tag[]) => void;
};

const VlogFilters = ({ selectedTags, onChange }: VlogFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const tagUrl = query ? `/api/tags?${new URLSearchParams({ q: query })}` : "/api/tags";
  const { items: tags, status } = useList<Tag>(isOpen ? tagUrl : null);
  const selectedIds = new Set(selectedTags.map((tag) => tag._id));
  const visibleTags = [...selectedTags, ...tags.filter((tag) => !selectedIds.has(tag._id))];

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex items-center gap-2 rounded-lg bg-slate-600 px-3 py-1.5 text-sm font-medium text-white shadow-md"
      >
        <FaFilter className="size-3" />
        Filters
      </button>

      <div
        hidden={!isOpen}
        className="absolute right-0 top-full z-10 mt-2 w-52 max-w-[75vw] rounded-lg bg-blue-300 p-3 text-slate-950 shadow-lg"
      >
        <label className="block text-center text-sm font-semibold">
          Filter by tags
          <input
            type="search"
            placeholder="Search tags"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            className="mt-2 block w-full rounded-full bg-slate-700 px-3 py-1.5 text-sm font-normal text-white placeholder:text-slate-200"
          />
        </label>
        {status === "loading" && tags.length === 0 && (
          <p className="mt-2 text-sm">Loading tags...</p>
        )}

        {status === "error" && tags.length === 0 && (
          <p role="alert" className="mt-2 text-sm">
            Could not load tags.
          </p>
        )}

        {status === "ready" && tags.length === 0 && (
          <p className="mt-2 text-sm">No matching tags.</p>
        )}

        {visibleTags.length > 0 && (
          <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-sm">
            {visibleTags.map((tag) => {
              const isSelected = selectedIds.has(tag._id);

              return (
                <li key={tag._id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      onChange(
                        isSelected
                          ? selectedTags.filter((item) => item._id !== tag._id)
                          : [...selectedTags, tag],
                      )
                    }
                    className={`w-full rounded-md px-2 py-1 text-left ${
                      isSelected ? "bg-blue-800 text-white" : "hover:bg-blue-200"
                    }`}
                  >
                    {tag.name}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {selectedTags.length > 0 && (
          <button type="button" onClick={() => onChange([])} className="mt-2 text-sm underline">
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default VlogFilters;
