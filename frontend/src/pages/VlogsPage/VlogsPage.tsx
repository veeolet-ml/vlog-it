import { useEffect, useState } from "react";
import VlogCard from "../../components/VlogCard/VlogCard.tsx";
import VlogViewerModal from "../../components/VlogViewerModal/VlogViewerModal.tsx";
import VlogFilters, { type Tag } from "../../components/VlogFilters/VlogFilters.tsx";
import { useAuth } from "../../hooks/auth.ts";
import { useList } from "../../hooks/useList.ts";
import { FaSearch } from "react-icons/fa";
import likeIcon from "../../assets/like.svg";

type FeedVlog = {
  _id: string;
  title: string;
  thumbnailUrl?: string;
  likesCount: number;
  tags: Tag[];
  likedByMe: boolean;
};

const VlogsPage = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (selectedTags.length > 0) {
    params.set("tagIds", selectedTags.map((tag) => tag._id).join(","));
  }

  const feedUrl = params.size > 0 ? `/api/vlogs?${params}` : "/api/vlogs";
  const {
    items: vlogs,
    status: feedStatus,
    updateAndRefresh: updateFeed,
  } = useList<FeedVlog>(feedUrl, user?._id);
  const {
    items: leaderboard,
    status: leaderboardStatus,
    updateAndRefresh: updateLeaderboard,
  } = useList<FeedVlog>("/api/vlogs/leaderboard", user?._id);
  const [selectedVlogId, setSelectedVlogId] = useState<string | null>(null);

  return (
    <>
      <div className="grid w-full max-w-6xl self-start items-start gap-4 text-white md:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <label className="order-first col-span-full flex w-full max-w-sm items-center gap-2 justify-self-center rounded-full border border-slate-400 bg-slate-200 px-4 py-2 text-slate-900 focus-within:ring-2 focus-within:ring-blue-700">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            placeholder="Search"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
          <FaSearch className="size-4 shrink-0" />
        </label>

        <section className="rounded-xl bg-blue-700 p-4 md:order-first">
          <h1 className="text-center text-lg font-semibold">Vloguri IT</h1>
          <div className="mt-2 flex justify-end">
            <VlogFilters selectedTags={selectedTags} onChange={setSelectedTags} />
          </div>
          {feedStatus === "loading" && vlogs.length === 0 && (
            <p className="mt-4 text-sm">Loading vlogs…</p>
          )}
          {feedStatus === "error" && vlogs.length === 0 && (
            <p role="alert" className="mt-4 text-sm">
              Could not load vlogs.
            </p>
          )}
          {feedStatus === "ready" && vlogs.length === 0 && (
            <p className="mt-4 text-sm">
              {params.size > 0 ? "No vlogs match your search." : "No vlogs yet."}
            </p>
          )}

          {vlogs.length > 0 && (
            <ul className="mt-4 grid gap-4 xl:grid-cols-2">
              {vlogs.map((vlog) => (
                <li key={vlog._id} className="min-w-0">
                  <VlogCard
                    title={vlog.title}
                    thumbnailUrl={vlog.thumbnailUrl}
                    onOpen={() => setSelectedVlogId(vlog._id)}
                    titleAside={
                      <span className="inline-flex items-center gap-1 text-sm">
                        <img
                          src={likeIcon}
                          alt=""
                          className={`size-4 ${vlog.likedByMe ? "" : "grayscale"}`}
                        />
                        {vlog.likesCount}
                        <span className="sr-only">
                          {vlog.likesCount === 1 ? " like" : " likes"}
                        </span>
                      </span>
                    }
                  >
                    {vlog.tags.length > 0 && (
                      <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-1 text-xs">
                        {vlog.tags.map((tag) => (
                          <li key={tag._id} className="rounded-full bg-slate-600 px-2 py-0.5">
                            {tag.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </VlogCard>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="order-first rounded-xl bg-sky-900 p-4 md:order-0">
          <h2 className="text-center text-lg font-semibold">Most Liked</h2>
          {leaderboardStatus === "loading" && leaderboard.length === 0 && (
            <p className="mt-4 text-sm">Loading most liked vlogs…</p>
          )}

          {leaderboardStatus === "error" && (
            <p role="alert" className="mt-4 text-sm">
              Could not load most liked vlogs.
            </p>
          )}

          {leaderboardStatus === "ready" && leaderboard.length === 0 && (
            <p className="mt-4 text-sm">No vlogs yet.</p>
          )}

          {leaderboard.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-4">
              {leaderboard.map((vlog) => (
                <li key={vlog._id} className="min-w-0">
                  <VlogCard
                    title={vlog.title}
                    thumbnailUrl={vlog.thumbnailUrl}
                    onOpen={() => setSelectedVlogId(vlog._id)}
                    titleAside={
                      <span className="inline-flex items-center gap-1 text-sm">
                        <img
                          src={likeIcon}
                          alt=""
                          className={`size-4 ${vlog.likedByMe ? "" : "grayscale"}`}
                        />
                        {vlog.likesCount}
                        <span className="sr-only">
                          {vlog.likesCount === 1 ? " like" : " likes"}
                        </span>
                      </span>
                    }
                  >
                    {vlog.tags.length > 0 && (
                      <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-1 text-xs">
                        {vlog.tags.map((tag) => (
                          <li key={tag._id} className="rounded-full bg-slate-600 px-2 py-0.5">
                            {tag.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </VlogCard>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {selectedVlogId && (
        <VlogViewerModal
          key={selectedVlogId}
          vlogId={selectedVlogId}
          onClose={() => setSelectedVlogId(null)}
          onLikeChange={(vlogId, like) => {
            const update = (items: FeedVlog[]) =>
              items.map((vlog) => (vlog._id === vlogId ? { ...vlog, ...like } : vlog));

            updateFeed(update);
            updateLeaderboard(update);
          }}
        />
      )}
    </>
  );
};

export default VlogsPage;
