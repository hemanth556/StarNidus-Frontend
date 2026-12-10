import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMyBlogPost, publishBlogPost, updateBlogDraft } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";
import BlogDraftForm from "../../Components/Blogs/BlogDraftForm";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import { useToast } from "../../ContextApi/Toastprovider";
import { JobsLayout } from "../Jobs/JobsLayout";

function EditDraft({ postId }) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getMyBlogPost(postId, controller.signal)
      .then((post) => {
        if (!controller.signal.aborted) setResult({ attempt, post });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ attempt, error });
      });

    return () => controller.abort();
  }, [postId, attempt]);

  const current = result?.attempt === attempt ? result : null;
  const post = current?.post;

  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: ({ details, publish }) => publish
      ? publishBlogPost(postId, details, post.updatedAt)
      : updateBlogDraft(postId, {
        ...details,
        expectedUpdatedAt: post.updatedAt,
      }),
    onSuccess: (_post, { publish }) => {
      addToast({ type: "success", message: publish ? "Blog post published." : "Blog draft updated." });
      navigate(publish ? "/blogs/me/posts?status=published" : "/blogs/me/posts", { replace: publish });
    },
  });

  function submit(details, publish) {
    setSubmission(publish ? "publish" : "save");
    mutate({ details, publish });
  }

  if (!current) return <Loader type="connections" />;

  if (current.error) {
    const missing = current.error.response?.status === 404;

    return (
      <ErrorState
        title={missing ? "Draft not found" : "Could not load this draft"}
        message={missing ? "Open one of your drafts from My posts." : undefined}
        height="min-h-[18rem]"
        onRetry={missing ? undefined : () => setAttempt((previous) => previous + 1)}
      />
    );
  }

  if (post.status !== "draft") {
    return (
      <ErrorState
        title="This post has already been published"
        message="Choose a draft from My posts to edit it."
        height="min-h-[18rem]"
      />
    );
  }

  return (
    <BlogDraftForm
      initialPost={post}
      onSave={(details) => submit(details, false)}
      onPublish={(details) => submit(details, true)}
      saving={isPending && submission === "save"}
      publishing={isPending && submission === "publish"}
      error={error}
    />
  );
}

export default function EditBlog() {
  const { postId } = useParams();

  return (
    <JobsLayout backTo="/blogs/me/posts" backLabel="My posts" wide>
      <EditDraft key={postId} postId={postId} />
    </JobsLayout>
  );
}
