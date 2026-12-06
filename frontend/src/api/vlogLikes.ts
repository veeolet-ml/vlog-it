export type LikeState = {
  likesCount: number;
  likedByMe: boolean;
};

export const toggleVlogLike = async (vlogId: string, likedByMe: boolean): Promise<LikeState> => {
  const response = await fetch(`/api/vlogs/${vlogId}/like`, {
    method: likedByMe ? "DELETE" : "PUT",
  });

  if (!response.ok) throw new Error("Could not update your like.");

  return response.json();
};
