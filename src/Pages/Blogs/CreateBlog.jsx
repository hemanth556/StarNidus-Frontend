import { useNavigate } from "react-router-dom";
import { createBlogDraft } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";
import BlogDraftForm from "../../Components/Blogs/BlogDraftForm";
import { useToast } from "../../ContextApi/Toastprovider";
import { JobsLayout } from "../Jobs/JobsLayout";

export default function CreateBlog() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: createBlogDraft,
    onSuccess: () => {
      addToast({ type: "success", message: "Blog draft saved." });
      navigate("/blogs/me/posts");
    },
  });

  return (
    <JobsLayout backTo="/blogs/me/posts" backLabel="My posts" wide>
      <BlogDraftForm onSave={mutate} saving={isPending} error={error} />
    </JobsLayout>
  );
}
