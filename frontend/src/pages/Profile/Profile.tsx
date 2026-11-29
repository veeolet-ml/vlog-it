import { useAuth } from "../../hooks/auth.ts";
import { FaFilter } from "react-icons/fa";
import { useState, useEffect } from "react";
import PostVlogModal, { type PostedVlog } from "../../components/PostVlogModal/PostVlogModal.tsx";
import VlogViewerModal from "../../components/VlogViewerModal/VlogViewerModal.tsx";

const Profile = () => {
  const { user } = useAuth();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [vlogs, setVlogs] = useState<PostedVlog[]>([]);

  const [vlogStatus, setVlogStatus] = useState<"loading" | "ready" | "error">("loading");
  const [selectedVlogId, setSelectedVlogId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadVlogs = async () => {
      try {
        const response = await fetch("/api/vlogs/mine", {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Could not load your vlogs.");

        const loaded: PostedVlog[] = await response.json();
        if (controller.signal.aborted) return;

        setVlogs((current) => [
          ...current,
          ...loaded.filter((vlog) => !current.some((item) => item._id === vlog._id)),
        ]);

        setVlogStatus("ready");
      } catch {
        if (!controller.signal.aborted) setVlogStatus("error");
      }
    };

    loadVlogs();
    return () => controller.abort();
  }, []);

  if (!user) return null;

  return (
    <>
      {isPostModalOpen && (
        <PostVlogModal
          onClose={() => setIsPostModalOpen(false)}
          onPosted={(vlog) => {
            setVlogs((current) => [vlog, ...current.filter((item) => item._id !== vlog._id)]);
            setIsPostModalOpen(false);
          }}
        />
      )}

      {selectedVlogId && (
        <VlogViewerModal
          key={selectedVlogId}
          vlogId={selectedVlogId}
          onClose={() => setSelectedVlogId(null)}
        />
      )}

      <section className="w-full max-w-4xl self-start rounded-xl bg-blue-700 p-6 text-white">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold">{user.fullName}</h1>

            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="font-medium">Email</dt>
                <dd className="wrap-anywhere text-white">{user.email}</dd>
              </div>
              <div>
                <dt className="font-medium">Phone</dt>
                <dd className="text-white">{user.phone}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            disabled
            className="rounded-lg bg-slate-600 px-4 py-2 text-sm font-medium text-white shadow-md/20"
          >
            Update Profile
          </button>
        </header>

        <section className="mt-6 border-t border-blue-200 pt-5">
          <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <h2 className="col-span-2 row-start-1 text-center text-lg font-semibold sm:col-span-1 sm:col-start-2">
              My Vlogs
            </h2>

            <button
              type="button"
              onClick={() => {
                setIsPostModalOpen(true);
              }}
              className="col-start-1 row-start-2 justify-self-start rounded-lg bg-slate-600 shadow-md/20 px-4 py-2 text-sm font-medium sm:row-start-1"
            >
              Post a vlog
            </button>

            <button
              type="button"
              disabled
              className="col-start-2 row-start-2 inline-flex items-center gap-2 justify-self-end rounded-lg bg-slate-600 shadow-md/20 px-4 py-2 text-sm font-medium sm:col-start-3 sm:row-start-1"
            >
              <FaFilter className="size-4 shrink-0" />
              Filters
            </button>
          </div>

          {vlogStatus === "loading" && <p className="mt-4 text-sm">Loading your vlogs…</p>}

          {vlogStatus === "error" && (
            <p role="alert" className="mt-4 text-sm">
              Could not load your vlogs.
            </p>
          )}

          {vlogStatus === "ready" && vlogs.length === 0 && (
            <p className="mt-4 text-sm">You haven’t posted any vlogs yet.</p>
          )}

          {vlogs.length > 0 && (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vlogs.map((vlog) => (
                <li key={vlog._id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setSelectedVlogId(vlog._id)}
                    className="block w-full cursor-pointer text-left"
                  >
                    {vlog.thumbnailUrl ? (
                      <img
                        src={vlog.thumbnailUrl}
                        alt=""
                        loading="lazy"
                        className="aspect-video w-full rounded-lg object-cover shadow-md"
                      />
                    ) : (
                      <span className="grid aspect-video place-items-center rounded-lg bg-blue-500">
                        Open vlog
                      </span>
                    )}

                    <span className="mt-2 block wrap-anywhere font-medium">{vlog.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </>
  );
};

export default Profile;
