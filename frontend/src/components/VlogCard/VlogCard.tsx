import { type ReactNode } from "react";

type VlogCardProps = {
  title: string;
  thumbnailUrl?: string;
  onOpen: () => void;
  children?: ReactNode;
};

const VlogCard = ({ title, thumbnailUrl, onOpen, children }: VlogCardProps) => {
  return (
    <>
      <button type="button" onClick={onOpen} className="block w-full cursor-pointer text-left">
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

        <span className="mt-2 block wrap-anywhere font-medium">{title}</span>
      </button>
      {children}
    </>
  );
};

export default VlogCard;
