import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlogBySlug } from "../../api/blogs";
import BlogComments from "../../Components/Blogs/BlogComments";
import BlogMarkdown from "../../Components/Blogs/BlogMarkdown";
import BlogPostMeta from "../../Components/Blogs/BlogPostMeta";
import BlogReactions from "../../Components/Blogs/BlogReactions";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import PageNotFound from "../../Components/Common/PageNotFound";
import useProfileReturn from "../../Routes/useProfileReturn";
import useHomeReturn from "../../Routes/useHomeReturn";
import { JobsLayout, panel } from "../Jobs/JobsLayout";

function BlogArticle({ slug }) {
  const profileReturn = useProfileReturn();
  const homeReturn = useHomeReturn();
  const origin = profileReturn ?? homeReturn;
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getBlogBySlug(slug, controller.signal)
      .then((post) => {
        if (!controller.signal.aborted) setResult({ attempt, post });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ attempt, error });
      });

    return () => controller.abort();
  }, [slug, attempt]);

  const current = result?.attempt === attempt ? result : null;
  if (current?.error?.response?.status === 404) return <PageNotFound />;

  return (
    <JobsLayout backTo={origin?.backTo ?? "/blogs"} backLabel={origin?.backLabel ?? "All blogs"} backState={origin?.backState} photoBackdrop>
      {!current && <Loader type="connections" />}
      {current?.error && (
        <ErrorState
          title="Could not load this post"
          height="min-h-[18rem]"
          onRetry={() => setAttempt((previous) => previous + 1)}
        />
      )}

      {current?.post && (
        <article className={`mx-auto max-w-3xl p-6 sm:p-10 ${panel}`}>
          <BlogMarkdown
            body={current.post.body}
            header={(
              <header className="mb-8 border-b border-white/10 pb-6">
                <h1 className="mb-4 break-words text-3xl font-bold tracking-tight sm:text-5xl">
                  {current.post.title}
                </h1>
                <BlogPostMeta post={current.post} />
              </header>
            )}
          />
          <div className="mb-7 mt-8">
            <BlogReactions postId={current.post.postId} engagement={current.post.engagement} />
          </div>
          <BlogComments postId={current.post.postId} />
        </article>
      )}
    </JobsLayout>
  );
}

export default function BlogDetails() {
  const { slug } = useParams();
  return <BlogArticle key={slug} slug={slug} />;
}
