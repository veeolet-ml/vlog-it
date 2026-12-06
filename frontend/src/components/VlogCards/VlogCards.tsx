import { useState, type ReactNode } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

type VlogCardProps<T> = {
  items: T[];
  renderCard: (item: T) => ReactNode;
  gridClassName?: string;
};

const VlogCards = <T extends { _id: string }>({
  items,
  renderCard,
  gridClassName = "",
}: VlogCardProps<T>) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item._id === activeId),
  );

  const showCard = (index: number) => {
    const item = items[index];
    if (item) setActiveId(item._id);
  };
  return (
    <div className="relative mt-4">
      <ul className={`grid grid-cols-1 gap-4 ${gridClassName}`}>
        {items.map((item, index) => (
          <li
            key={item._id}
            className={index === activeIndex ? "min-w-0" : "hidden min-w-0 md:list-item"}
          >
            {renderCard(item)}
          </li>
        ))}
      </ul>

      {items.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] flex aspect-video items-center justify-between px-1 md:hidden">
          <button
            type="button"
            aria-label="Previous vlog"
            disabled={activeIndex === 0}
            onClick={() => showCard(activeIndex - 1)}
            className="pointer-events-auto grid size-9 place-items-center rounded-full bg-black/60 text-white disabled:opacity-40"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <span className="sr-only" aria-live="polite">
            Vlog {activeIndex + 1} of {items.length}
          </span>

          <button
            type="button"
            aria-label="Next vlog"
            disabled={activeIndex === items.length - 1}
            onClick={() => showCard(activeIndex + 1)}
            className="pointer-events-auto grid size-9 place-items-center rounded-full bg-black/60 text-white disabled:opacity-40"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default VlogCards;
