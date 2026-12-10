import { useCallback } from "react";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { getMyBlogPosts, getNextBlogPage } from "../../api/blogs";
import DeleteBlogAction from "../../Components/Blogs/DeleteBlogAction";
import Button from "../../Components/Common/Button";
import ContentPostCard from "../../Components/Common/ContentPostCard";
import ContentCardAuthor from "../../Components/Common/ContentCardAuthor";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import usePaginatedList from "../../hooks/usePaginatedList";
import useProfileReturn from "../../Routes/useProfileReturn";
import { JobsLayout, focus } from "../Jobs/JobsLayout";

const postViews = [
  { status: "draft", label: "Drafts", to: "/blogs/me/posts" },
  { status: "published", label: "Published", to: "/blogs/me/posts?status=published" },
];

export default function MyPosts() {
  const [searchParams] = useSearchParams();
  const profileReturn = useProfileReturn();
  const status = searchParams.get("status") === "published" ? "published" : "draft";

  return (
    <JobsLayout backTo={profileReturn?.backTo ?? "/blogs"} backLabel={profileReturn?.backLabel ?? "All blogs"}>
      <header className="mx-auto mb-6 flex max-w-2xl flex-wrap items-start justify-between gap-5">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My posts</h1>
        <Link
          to="/blogs/me/posts/new"
          className={`btn btn-outline rounded-xl border-info/40 bg-transparent text-info hover:border-info hover:text-white ${focus}`}
        >
          New post
        </Link>
      </header>

      <nav aria-label="Post status" className="mx-auto mb-6 flex max-w-2xl gap-1 rounded-2xl border border-slate-700/65 bg-[#10141f] p-1.5">
        {postViews.map((view) => (
          <Link
            key={view.status}
            to={view.to}
            state={profileReturn?.state}
            aria-current={status === view.status ? "page" : undefined}
            className={`flex-1 rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white aria-[current=page]:bg-indigo-500/20 aria-[current=page]:text-indigo-100 ${focus}`}
          >
            {view.label}
          </Link>
        ))}
      </nav>

      <PostList key={status} status={status} returnState={profileReturn?.state} />
    </JobsLayout>
  );
}

function PostList({ status, returnState }) {
  const user = useSelector((state) => state.user);
  const authorName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const getPage = useCallback((page, signal) => getMyBlogPosts(page, signal, status), [status]);
  const {
    pages,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = usePaginatedList(getPage, getNextBlogPage);

  const posts = [...new Map(
    pages.flatMap(({ data }) => data.map((post) => [post._id, post]))
  ).values()];

  return (
      <section
        aria-label={status === "draft" ? "Your drafts" : "Your published posts"}
        aria-busy={isLoading || isFetchingNextPage}
        className="mx-auto max-w-2xl space-y-6 sm:space-y-8"
      >
        {isLoading && <Loader type="connections" />}

        {!isLoading && !isError && posts.length === 0 && (
          <EmptyState
            title={status === "draft" ? "No drafts yet" : "No published posts yet"}
            message={status === "draft" ? "Create a new post to start writing." : "Open a draft and publish it to share it on Blogs."}
          />
        )}

        {posts.map((post) => (
          <ContentPostCard
            key={post._id}
            title={post.title}
            tags={post.tags}
            photos={post.photos}
            excerpt={post.excerpt}
            author={<ContentCardAuthor userId={user?._id} name={authorName} photoUrl={user?.photoUrl} />}
            badge={(
              <span className={post.status === "published"
                ? "rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                : "rounded-full border border-slate-400/25 bg-slate-400/10 px-3 py-1 text-xs font-medium text-slate-200"}>
                {post.status === "published" ? "Published" : "Draft"}
              </span>
            )}
            actions={(
              <>
                {post.status === "draft" ? (
                  <Link
                    to={`/blogs/me/posts/${encodeURIComponent(post._id)}/edit`}
                    className={`rounded text-sm font-semibold text-indigo-200 hover:text-white ${focus}`}
                  >
                    Edit draft
                  </Link>
                ) : post.status === "published" && post.slug ? (
                  <Link
                    to={`/blogs/${encodeURIComponent(post.slug)}`}
                    state={returnState}
                    className={`rounded text-sm font-semibold text-indigo-200 hover:text-white ${focus}`}
                  >
                    View public post
                  </Link>
                ) : null}
                <DeleteBlogAction post={post} onDeleted={refetch} />
              </>
            )}
          />
        ))}

        {isError && (
          <ErrorState
            title="Could not load your posts"
            height="min-h-[18rem]"
            onRetry={refetch}
          />
        )}

        {hasNextPage && !isError && (
          <div className="flex justify-center">
            <Button
              variant="primary"
              loading={isFetchingNextPage}
              onClick={fetchNextPage}
            >
              Load more posts
            </Button>
          </div>
        )}
      </section>
  );
}
