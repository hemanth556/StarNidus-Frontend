import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getBlogs, getNextBlogPage } from "../../api/blogs";
import BlogFeedCard from "../../Components/Blogs/BlogFeedCard";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout, focus } from "../Jobs/JobsLayout";

export default function Blogs() {
  const isLoggedIn = useSelector((state) => state.user != null);
  const {
    pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch,
  } = usePaginatedList(getBlogs, getNextBlogPage);
  const posts = [...new Map(pages.flatMap(({ data }) => data.map((post) => [post.postId, post]))).values()];

  return (
    <JobsLayout backTo="/" backLabel="Home" photoBackdrop>
      <header className="mx-auto mb-8 flex max-w-2xl flex-wrap items-start justify-between gap-5 sm:mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">blogs</span>
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-gray-300">Read how developers built their projects and solved technical problems.</p>
        </div>
        {isLoggedIn && (
          <nav aria-label="Blog library" className="flex flex-wrap gap-2">
            <Link to="/blogs/me/posts" className={`btn btn-outline rounded-xl border-white/20 bg-transparent text-gray-200 hover:text-white ${focus}`}>My posts</Link>
            <Link to="/blogs/me/saved" className={`btn btn-outline rounded-xl border-white/20 bg-transparent text-gray-200 hover:text-white ${focus}`}>Saved posts</Link>
          </nav>
        )}
      </header>

      <section aria-label="Published blogs" aria-busy={isLoading || isFetchingNextPage} className="mx-auto max-w-2xl space-y-6 sm:space-y-8">
        {isLoading && <Loader type="connections" />}
        {!isLoading && !isError && posts.length === 0 && (
          <EmptyState title="No published posts" message="Published blogs will appear here." />
        )}

        {posts.map((post) => <BlogFeedCard key={post.postId} post={post} />)}

        {isError && <ErrorState title="Could not load blogs" height="min-h-[18rem]" onRetry={refetch} />}
        {hasNextPage && !isError && (
          <div className="flex justify-center">
            <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more posts</Button>
          </div>
        )}
      </section>
    </JobsLayout>
  );
}
