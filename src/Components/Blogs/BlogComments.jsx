import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { createBlogComment, getBlogComments, getNextBlogPage } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function BlogComments({ postId, loadComments = getBlogComments, createComment = createBlogComment }) {
  const signedIn = useSelector((state) => state.user != null);
  const { hash } = useLocation();
  const section = useRef(null);
  const input = useRef(null);
  const [body, setBody] = useState("");
  const [reply, setReply] = useState(null);
  const getPage = useCallback((page, signal) => loadComments(postId, page, signal), [postId, loadComments]);
  const { pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = usePaginatedList(getPage, getNextBlogPage);
  const comments = [...new Map(pages.flatMap(({ data }) => data.map((comment) => [comment.commentId, comment]))).values()];

  useEffect(() => {
    if (hash === "#comments") section.current?.scrollIntoView({ block: "start" });
  }, [hash]);

  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: (details) => createComment(postId, details),
    onSuccess: () => {
      setBody("");
      setReply(null);
      refetch();
    },
  });

  function submit(event) {
    event.preventDefault();
    if (!body.trim() || isPending) return;
    mutate({ body: body.trim(), parentId: reply?.commentId });
  }

  function replyTo(comment) {
    setReply(comment);
    input.current?.focus();
  }

  return (
    <section ref={section} id="comments" aria-labelledby="comments-heading" className="scroll-mt-[calc(var(--app-header-height,0rem)+1rem)] border-t border-white/10 pt-7">
      <h2 id="comments-heading" className="mb-5 text-xl font-semibold">Comments</h2>
      {signedIn ? (
        <form onSubmit={submit} className="mb-6 space-y-3">
          {reply && (
            <div className="flex flex-wrap items-center gap-3 text-sm text-indigo-200">
              Replying to {reply.authorName || "this comment"}
              <button type="button" className="underline" onClick={() => setReply(null)} disabled={isPending}>Cancel reply</button>
            </div>
          )}
          <label className="block text-sm font-medium text-slate-200">
            {reply ? "Your reply" : "Your comment"}
            <textarea ref={input} value={body} onChange={(event) => setBody(event.target.value)} maxLength={2000} rows={3} required disabled={isPending} className="mt-2 block w-full resize-y rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white focus:border-indigo-400 focus:outline-none" />
          </label>
          {error && <p role="alert" className="text-sm text-red-300">{error.response?.data?.message || "Could not post your comment. Try again."}</p>}
          <Button type="submit" variant="primary" disabled={!body.trim()} loading={isPending}>{reply ? "Post reply" : "Post comment"}</Button>
        </form>
      ) : (
        <Link to="/login" className="mb-6 inline-block rounded text-sm font-medium text-indigo-200 hover:text-white focus-visible:outline-2">Sign in to comment</Link>
      )}

      {isLoading && <p role="status" className="text-sm text-slate-300">Loading comments…</p>}
      {!isLoading && !isError && comments.length === 0 && <p className="text-sm text-slate-400">No comments yet.</p>}
      {comments.length > 0 && (
        <ul className="space-y-3">
          {comments.map((comment) => (
            <li key={comment.commentId} id={`comment-${comment.commentId}`} className="rounded-2xl border border-slate-700/60 bg-slate-950/45 p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-semibold text-slate-100">{comment.authorName || "Reader"}</span>
                {comment.isPostAuthor && <span className="rounded-full bg-indigo-400/15 px-2 py-0.5 text-xs text-indigo-200">Author</span>}
                {comment.createdAt && <time className="text-xs text-slate-400" dateTime={comment.createdAt}>{dateFormat.format(new Date(comment.createdAt))}</time>}
              </div>
              {comment.parentId && <p className="mt-2 text-xs text-indigo-200">Reply to {comment.replyTo || "a comment"}</p>}
              <p className="mt-2 text-sm leading-6 break-words whitespace-pre-wrap text-slate-200">{comment.body}</p>
              {signedIn && !comment.parentId && (
                <button type="button" onClick={() => replyTo(comment)} disabled={isPending} className="mt-2 rounded text-sm font-medium text-indigo-200 hover:text-white focus-visible:outline-2">Reply</button>
              )}
            </li>
          ))}
        </ul>
      )}
      {isError && <Button className="mt-4" onClick={refetch}>Retry loading comments</Button>}
      {hasNextPage && !isError && <Button className="mt-4" onClick={fetchNextPage} loading={isFetchingNextPage}>Load more comments</Button>}
    </section>
  );
}
