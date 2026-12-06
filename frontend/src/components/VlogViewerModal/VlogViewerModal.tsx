import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { type PostedVlog } from "../PostVlogModal/PostVlogModal";
import { IoIosClose } from "react-icons/io";
import likeIcon from "../../assets/like.svg";
import { useAuth } from "../../hooks/auth";

type LikeState = {
  likesCount: number;
  likedByMe: boolean;
};

type VlogDetails = PostedVlog & LikeState;

type VlogViewerModalProps = {
  vlogId: string;
  onClose: () => void;
  onLikeChange?: (vlogId: string, like: LikeState) => void;
};

const VlogViewerModal = ({ vlogId, onClose, onLikeChange }: VlogViewerModalProps) => {
  const { user, status } = useAuth();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [vlog, setVlog] = useState<VlogDetails | null>(null);
  const [isLiking, setIsLiking] = useState(false);
  const [likeError, setLikeError] = useState("");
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

        const result: VlogDetails = await response.json();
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

  const toggleLike = async () => {
    if (!user || !vlog || isLiking) return;

    setIsLiking(true);
    setLikeError("");

    try {
      const response = await fetch(`/api/vlogs/${vlog._id}/like`, {
        method: vlog.likedByMe ? "DELETE" : "PUT",
      });

      if (!response.ok) throw new Error("Could not update your like.");

      const result: LikeState = await response.json();
      setVlog((current) => (current ? { ...current, ...result } : current));
      onLikeChange?.(vlog._id, result);
    } catch {
      setLikeError("Could not update your like.");
    } finally {
      setIsLiking(false);
    }
  };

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

          <div className="mt-3 flex items-start justify-between gap-4">
            <h2 className="min-w-0 wrap-anywhere text-2xl font-semibold">{vlog.title}</h2>
            {user ? (
              <button
                type="button"
                aria-label={`Like vlog, ${vlog.likesCount} likes`}
                aria-pressed={vlog.likedByMe}
                disabled={isLiking}
                onClick={toggleLike}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-2 py-1 font-semibold hover:bg-white/10 disabled:opacity-60"
              >
                <img
                  src={likeIcon}
                  alt=""
                  className={`size-7 ${vlog.likedByMe ? "" : "grayscale"}`}
                />
                <span>{vlog.likesCount}</span>
              </button>
            ) : (
              <div className="shrink-0 text-right text-sm">
                <p>
                  {vlog.likesCount} {vlog.likesCount !== 1 ? "likes" : "like"}
                </p>
                {status !== "loading" && (
                  <Link to="/login" className="underline">
                    Sign in to like
                  </Link>
                )}
              </div>
            )}
          </div>

          {likeError && (
            <p role="alert" className="mt-2 text-sm">
              {likeError}
            </p>
          )}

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
