import { useEffect, useRef, useState } from "react";
import { type PostedVlog } from "../PostVlogModal/PostVlogModal";
import { IoIosClose } from "react-icons/io";

type VlogViewerModalProps = {
  vlogId: string;
  onClose: () => void;
};

const VlogViewerModal = ({ vlogId, onClose }: VlogViewerModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [vlog, setVlog] = useState<PostedVlog | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    const controller = new AbortController();
    dialog?.showModal();

    const loadVlog = async () => {
      try {
        const response = await fetch(`/api/vlogs/${vlogId}`, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Could not load this vlog.");

        const result: PostedVlog = await response.json();
        if (!controller.signal.aborted) setVlog(result);
      } catch {
        if (!controller.signal.aborted) setError("Could not load this vlog.");
      }
    };

    loadVlog();

    return () => {
      controller.abort();
      dialog?.close();
    };
  }, [vlogId]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-11/12 max-w-4xl overflow-auto
      rounded-4xl bg-blue-700 p-5 pt-10 text-white shadow-xl backdrop:bg-black/20"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-2 cursor-pointer text-2xl"
      >
        <IoIosClose />
      </button>

      {error && <p role="alert">{error}</p>}
      {!vlog && !error && <p>Loading vlog…</p>}

      {vlog && (
        <>
          {vlog.videoUrl ? (
            <video
              src={vlog.videoUrl}
              poster={vlog.thumbnailUrl}
              controls
              playsInline
              preload="none"
              className="aspect-video w-full rounded-xl bg-black object-contain"
            ></video>
          ) : vlog.thumbnailUrl ? (
            <img src={vlog.thumbnailUrl} className="w-full rounded-xl" />
          ) : null}

          <h2 className="mt-3 text-2xl font-semibold">{vlog.title}</h2>
          {vlog.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              <span>Tags:</span>
              {vlog.tags.map((tag) => (
                <span key={tag._id} className="rounded-full bg-slate-600 px-3 py-1">
                  {tag.name}
                </span>
              ))}
            </div>
          )}
          <p className="mt-3 whitespace-pre-wrap wrap-anywhere">{vlog.description}</p>
        </>
      )}
    </dialog>
  );
};

export default VlogViewerModal;
