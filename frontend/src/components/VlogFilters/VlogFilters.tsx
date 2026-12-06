import { useState } from "react";
import { FaFilter } from "react-icons/fa";

const VlogFilters = () => {
  const [isOpen, setIsOpen] = useState(false);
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
            className="mt-2 block w-full rounded-full bg-slate-700 px-3 py-1.5 text-sm font-normal text-white placeholder:text-slate-200"
          />
        </label>
      </div>
    </div>
  );
};

export default VlogFilters;
