import { getNextBlogPage, getSavedBlogs } from "../../api/blogs";
import BlogFeedCard from "../../Components/Blogs/BlogFeedCard";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import usePaginatedList from "../../hooks/usePaginatedList";
import useProfileReturn from "../../Routes/useProfileReturn";
import { JobsLayout } from "../Jobs/JobsLayout";

export default function SavedBlogs() {
  const profileReturn = useProfileReturn();
  const { pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = usePaginatedList(getSavedBlogs, getNextBlogPage);
  const posts = [...new Map(pages.flatMap(({ data }) => data.map((post) => [post.postId, post]))).values()];

  return (
    <JobsLayout backTo={profileReturn?.backTo ?? "/blogs"} backLabel={profileReturn?.backLabel ?? "All blogs"}>
      <header className="mx-auto mb-8 max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Saved posts</h1>
      </header>
      <section aria-label="Saved posts" aria-busy={isLoading || isFetchingNextPage} className="mx-auto max-w-2xl space-y-6 sm:space-y-8">
        {isLoading && <Loader type="connections" />}
        {!isLoading && !isError && posts.length === 0 && <EmptyState title="No saved posts yet" message="Save an article from Blogs to find it here later." />}
        {posts.map((post) => <BlogFeedCard key={post.postId} post={post} onUnsave={refetch} returnState={profileReturn?.state} />)}
        {isError && <ErrorState title="Could not load saved posts" height="min-h-[18rem]" onRetry={refetch} />}
        {hasNextPage && !isError && (
          <div className="flex justify-center">
            <Button variant="primary" onClick={fetchNextPage} loading={isFetchingNextPage}>Load more posts</Button>
          </div>
        )}
      </section>
    </JobsLayout>
  );
}
