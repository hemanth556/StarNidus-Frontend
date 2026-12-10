import { useState } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { deleteBlogPost } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import BlogPostDialog from "./BlogPostDialog";

export default function DeleteBlogAction({ post, onDeleted }) {
  const [open, setOpen] = useState(false);
  const { addToast } = useToast();
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: () => deleteBlogPost(post._id),
    onSuccess: () => {
      setOpen(false);
      addToast({ type: "success", message: "Blog post deleted." });
      onDeleted();
    },
  });

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded text-sm font-medium text-red-300 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300">
        <DeleteOutlined aria-hidden="true" /> Delete
      </button>
      {open && (
        <BlogPostDialog
          heading="Delete this blog post?"
          confirmText="Delete post"
          variant="error"
          onConfirm={() => mutate()}
          onCancel={() => setOpen(false)}
          loading={isPending}
          error={error && (error.response?.data?.message || "Could not delete this post. Try again.")}
        >
          <strong className="text-white">{post.title}</strong> will be removed from My posts{post.status === "published" ? " and the public Blogs feed" : ""}.
        </BlogPostDialog>
      )}
    </>
  );
}
