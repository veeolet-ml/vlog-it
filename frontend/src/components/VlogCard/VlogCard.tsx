import { type ReactNode } from "react";

type VlogCardProps = {
  title: string;
  thumbnailUrl?: string;
  onOpen: () => void;
  children?: ReactNode;
  titleAside?: ReactNode;
};

const VlogCard = ({ title, thumbnailUrl, onOpen, children, titleAside }: VlogCardProps) => {
  return (
    <>
      <div className="relative isolate">
        <button
          type="button"
          aria-label={`Open vlog: ${title}`}
          onClick={onOpen}
          className="block w-full cursor-pointer text-left after:absolute after:inset-0"
        >
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt=""
              loading="lazy"
              className="aspect-video w-full rounded-lg object-cover shadow-md"
            />
          ) : (
            <span className="grid aspect-video place-items-center rounded-lg bg-blue-500">
              Open vlog
            </span>
          )}
        </button>

        <div className="mt-2 flex items-start justify-between gap-2">
          <span className="min-w-0 wrap-anywhere font-medium">{title}</span>
          {titleAside && <div className="relative z-10 shrink-0">{titleAside}</div>}
        </div>
      </div>
      {children}
    </>
  );
};

export default VlogCard;
