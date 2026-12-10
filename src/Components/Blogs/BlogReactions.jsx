import { useState } from "react";
import { BookOutlined, HeartFilled, HeartOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { updateBlogReaction } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";

const actionClass = "inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 aria-pressed:border-indigo-400/40 aria-pressed:bg-indigo-400/10 aria-pressed:text-indigo-200 disabled:opacity-60";

export default function BlogReactions({ postId, engagement, onUnsave, updateReaction = updateBlogReaction }) {
  const signedIn = useSelector((state) => state.user != null);
  const [updated, setUpdated] = useState(null);
  const { liked, saved, likeCount } = updated ?? engagement ?? { liked: false, saved: false, likeCount: 0 };
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: ({ kind, active }) => updateReaction(postId, kind, active),
    onSuccess: (result, { kind, active }) => {
      setUpdated(result);
      if (kind === "save" && !active) onUnsave?.();
    },
  });

  if (!signedIn) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
        <span className="inline-flex items-center gap-2"><HeartOutlined aria-hidden="true" /> {likeCount} {likeCount === 1 ? "like" : "likes"}</span>
        <Link to="/login" className="rounded text-indigo-200 hover:text-white focus-visible:outline-2">Sign in to react</Link>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" aria-label={`Like post, ${likeCount} ${likeCount === 1 ? "like" : "likes"}`} aria-pressed={liked} disabled={isPending} onClick={() => mutate({ kind: "like", active: !liked })} className={actionClass}>
          {liked ? <HeartFilled aria-hidden="true" /> : <HeartOutlined aria-hidden="true" />}
          <span>{likeCount}</span>
        </button>
        <button type="button" aria-label="Save post" aria-pressed={saved} disabled={isPending} onClick={() => mutate({ kind: "save", active: !saved })} className={actionClass}>
          <BookOutlined aria-hidden="true" /> {saved ? "Saved" : "Save"}
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-300">{error.response?.data?.message || "Could not update this post. Try again."}</p>}
    </div>
  );
}
