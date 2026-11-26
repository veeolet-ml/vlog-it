import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { IoIosClose } from "react-icons/io";

type Tag = {
  _id: string;
  name: string;
  slug: string;
};

export type PostedVlog = {
  _id: string;
  title: string;
  description: string;
  tags: Tag[];
  videoUrl?: string;
  thumbnailUrl?: string;
};

type PostVlogModalProps = {
  onClose: () => void;
  onPosted: (vlog: PostedVlog) => void;
};

const PostVlogModal = ({ onClose, onPosted }: PostVlogModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [video, setVideo] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const [error, setError] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const controller = new AbortController();
    dialog?.showModal();

    fetch("/api/tags", { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) setTags(await response.json());
      })
      .catch(() => undefined);

    return () => {
      controller.abort();
      dialog?.close();
    };
  }, []);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPosting) return;

    const data = new FormData(event.currentTarget);
    data.set("tagIds", JSON.stringify(data.getAll("tagIds")));

    if (video) data.set("video", video);
    if (thumbnail) data.set("thumbnail", thumbnail);
    setError("");
    setIsPosting(true);

    try {
      const response = await fetch("/api/vlogs", {
        method: "POST",
        body: data,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Could not post the vlog.");
      }

      onPosted(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not post the vlog.");
    } finally {
      setIsPosting(false);
    }
  };

  const fileFields = [
    {
      label: "Video",
      accept: ".mp4,.webm",
      file: video,
      setFile: setVideo,
    },
    {
      label: "Thumbnail",
      accept: ".jpg,.jpeg,.png,.webp",
      file: thumbnail,
      setFile: setThumbnail,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-label="Post a vlog"
      onCancel={(event) => {
        event.preventDefault();
        if (!isPosting) onClose();
      }}
      className="fixed inset-0 m-auto max-w-2xl w-11/12 overflow-auto rounded-xl bg-blue-700 p-4 text-white shadow-xl backdrop:bg-black/20"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        disabled={isPosting}
        className="absolute right-4 top-2 text-2xl cursor-pointer"
      >
        <IoIosClose />
      </button>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={isPosting} className="grid gap-5 pt-6 sm:grid-cols-2">
          <div className="grid min-w-0 grid-rows-2 gap-3 rounded-xl bg-blue-500 p-4 shadow-md/20 sm:min-h-64">
            {fileFields.map(({ label, accept, file, setFile }) => (
              <label
                key={label}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const dropped = event.dataTransfer.files[0];
                  if (dropped) setFile(dropped);
                }}
                className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/50 p-3 text-center text-sm hover:bg-white/10 focus-within:ring-2 focus-within:ring-white"
              >
                <span className="block font-semibold">{`Upload ${label}`}</span>
                <span className="block wrap-anywhere text-xs text-white">
                  {file?.name ?? "Choose a file or drop it here"}
                </span>
                <input
                  type="file"
                  accept={accept}
                  className="sr-only"
                  onChange={(event) => {
                    const selected = event.currentTarget.files?.[0];
                    if (selected) setFile(selected);
                  }}
                />
              </label>
            ))}
          </div>

          <div className="space-y-4 px-2 pb-3 sm:pr-3 sm:pt-7">
            <label className="flex items-center gap-3 border-b border-white/50 py-2 text-sm focus-within:border-white">
              <span className="shrink-0">Video name:</span>
              <input
                name="title"
                required
                maxLength={120}
                className="min-w-0 flex-1 bg-transparent outline-none"
              />
            </label>
            <label className="flex items-start gap-3 border-b border-white/50 py-2 text-sm focus-within:border-white">
              <span className="shrink-0">Description:</span>
              <textarea
                name="description"
                required
                maxLength={4000}
                rows={2}
                className="min-w-0 flex-1 resize-y bg-transparent outline-none"
              />
            </label>
            <fieldset className="border-b border-white/50 pb-2 text-sm">
              <legend>Tags</legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {tags.map((tag) => (
                  <label key={tag._id} className="cursor-pointer">
                    <input type="checkbox" name="tagIds" value={tag._id} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-white/50 px-3 py-1 text-sm peer-checked:bg-white peer-checked:text-blue-800 peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                      {tag.name}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="mt-3 text-center text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPosting}
          className="mx-auto mt-4 block w-48 rounded-lg bg-slate-600 px-4 py-2 font-semibold shadow-md"
        >
          {isPosting ? "Posting..." : "Post vlog"}
        </button>
      </form>
    </dialog>
  );
};

export default PostVlogModal;
