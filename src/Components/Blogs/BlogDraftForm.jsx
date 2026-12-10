import { useState } from "react";
import { SaveOutlined, SendOutlined } from "@ant-design/icons";
import { uploadBlogImage } from "../../api/blogs";
import useAxiosMutation from "../../api/useAxiosMutation";
import Button from "../Common/Button";
import BlogImageFields from "./BlogImageFields";
import BlogPostPreview from "./BlogPostPreview";
import BlogPostDialog from "./BlogPostDialog";
import BlogWritingFields from "./BlogWritingFields";

const fieldClass =
  "w-full rounded-xl border border-slate-700/75 bg-[#0b0f19] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400/70 focus:outline-none";
const modeButton = "rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300";
const activeMode = "bg-indigo-400/15 text-indigo-100";
const inactiveMode = "text-slate-300 hover:text-white";
const maxBodyLength = 30_000;
const primaryActionClass = "border-indigo-400/70! bg-indigo-600! px-5 text-white! shadow-lg shadow-indigo-950/40 hover:bg-indigo-500! disabled:hover:bg-indigo-600!";

async function insertPhotos(body, photos) {
  let nextBody = body.trimEnd();
  let insertedCount = 0;

  for (const { image, altText } of photos) {
    const safeAlt = altText.trim().replace(/[\\[\]]/g, "\\$&");
    try {
      const { url } = await uploadBlogImage(image);
      const markdown = `![${safeAlt}](<${url}>)`;
      const updatedBody = [nextBody, markdown].filter(Boolean).join("\n\n");
      if (updatedBody.length > maxBodyLength) {
        return { nextBody, insertedCount, errorMessage: "Shorten the post body before inserting more photos." };
      }

      nextBody = updatedBody;
      insertedCount += 1;
    } catch (error) {
      const reason = error.response?.data?.message || "Try uploading again.";
      return { nextBody, insertedCount, errorMessage: `Could not upload ${image.name}. ${reason}` };
    }
  }

  return { nextBody, insertedCount, errorMessage: "" };
}

export default function BlogDraftForm({ initialPost, onSave, onPublish, saving, publishing, error }) {
  const isEditing = Boolean(initialPost);
  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [body, setBody] = useState(initialPost?.body ?? "");
  const [tagText, setTagText] = useState(initialPost?.tags?.join(", ") ?? "");
  const [photos, setPhotos] = useState([]);
  const [draftToPublish, setDraftToPublish] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const tags = [...new Set(tagText.split(",").map((tag) => tag.trim()).filter(Boolean))];
  const { mutateAsync, isPending: uploading } = useAxiosMutation({
    mutationFn: (selectedPhotos) => insertPhotos(body, selectedPhotos),
    onSuccess: ({ nextBody, insertedCount, errorMessage }) => {
      if (insertedCount === 0) return;
      setBody(nextBody);
      if (!errorMessage) setShowPreview(true);
    },
  });

  async function uploadPhotos(selectedPhotos) {
    try {
      return await mutateAsync(selectedPhotos);
    } catch {
      return { insertedCount: 0, errorMessage: "Could not upload photos. Please try again." };
    }
  }

  function prepareDraft() {
    if (!title.trim()) {
      setValidationMessage("Enter a title for your post.");
      setShowPreview(false);
      return;
    }

    if (tags.length > 5 || tags.some((tag) => tag.length > 40)) {
      setValidationMessage("Use up to five tags, with at most 40 characters per tag.");
      setShowPreview(false);
      return;
    }

    setValidationMessage("");
    return { title: title.trim(), body, tags };
  }

  const busy = saving || publishing || uploading;
  const actionsDisabled = busy || photos.length > 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (actionsDisabled) return;

    const draft = prepareDraft();
    if (draft) onSave(draft);
  }

  function reviewPublication() {
    if (actionsDisabled) return;
    const draft = prepareDraft();
    if (!draft) return;
    if (!draft.body.trim()) {
      setValidationMessage("Write something before publishing.");
      setShowPreview(false);
      return;
    }

    setDraftToPublish(draft);
  }

  const message = validationMessage || error?.response?.data?.message ||
    (error ? `Could not ${onPublish ? "update your post" : "save your draft"}. Please try again.` : "");

  return (
    <form onSubmit={handleSubmit} noValidate>
      <header className="mb-7 flex flex-wrap items-center justify-between gap-5 border-b border-slate-700/60 pb-6 sm:mb-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {isEditing ? "Edit draft" : "New post"}
          </h1>
          <p className="mt-2 text-sm text-slate-300">Write in Markdown and preview your article as you go.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            type="submit"
            variant="primary"
            loading={saving}
            disabled={actionsDisabled}
            className={onPublish ? "px-5" : primaryActionClass}
          >
            <SaveOutlined aria-hidden="true" /> {isEditing ? "Save changes" : "Save draft"}
          </Button>
          {onPublish && (
            <Button
              variant="primary"
              onClick={reviewPublication}
              loading={publishing}
              disabled={actionsDisabled}
              className={primaryActionClass}
            >
              <SendOutlined aria-hidden="true" /> Publish post
            </Button>
          )}
        </div>
      </header>

      {message && (
        <p role="alert" className="mb-5 rounded-xl border border-red-400/25 bg-red-400/8 px-4 py-3 text-sm text-red-200">
          {message}
        </p>
      )}

      <div role="group" aria-label="Editor view" className="mb-5 inline-flex gap-1 rounded-xl border border-slate-700/65 bg-[#0d111c] p-1 lg:hidden">
        <button type="button" aria-controls="blog-editor" aria-pressed={!showPreview} onClick={() => setShowPreview(false)} className={`${modeButton} ${showPreview ? inactiveMode : activeMode}`}>
          Write
        </button>
        <button type="button" aria-controls="blog-preview" aria-pressed={showPreview} onClick={() => setShowPreview(true)} className={`${modeButton} ${showPreview ? activeMode : inactiveMode}`}>
          Preview
        </button>
      </div>

      <fieldset disabled={busy} className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-6">
        <div id="blog-editor" className={`${showPreview ? "hidden" : "block"} min-w-0 space-y-5 lg:block`}>
          <BlogWritingFields title={title} setTitle={setTitle} body={body} setBody={setBody} maxBodyLength={maxBodyLength} />

          <section aria-label="Post details" className="space-y-5 rounded-3xl border border-slate-700/65 bg-[#111521] p-5 shadow-xl shadow-black/20 sm:p-7">
            <label className="block space-y-2">
              <span className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-100">
                Tags <span className="text-xs font-normal tabular-nums text-slate-400">{tags.length} / 5</span>
              </span>
              <input
                className={fieldClass}
                value={tagText}
                onChange={(event) => setTagText(event.target.value)}
                placeholder="React, Accessibility, Frontend"
              />
              <span className="block text-xs text-slate-400">Separate tags with commas.</span>
            </label>

            <BlogImageFields fieldClass={fieldClass} photos={photos} setPhotos={setPhotos} onInsert={uploadPhotos} uploading={uploading} />
          </section>
        </div>

        <BlogPostPreview title={title} body={body} tags={tags.slice(0, 5)} showPreview={showPreview} />
      </fieldset>
      {draftToPublish && (
        <BlogPostDialog
          heading="Publish this post?"
          confirmText="Publish post"
          onCancel={() => setDraftToPublish(null)}
          onConfirm={() => {
            setDraftToPublish(null);
            onPublish(draftToPublish);
          }}
        >
          <strong className="text-white">{draftToPublish.title}</strong> and its photos will be visible to anyone who visits Blogs.
        </BlogPostDialog>
      )}
    </form>
  );
}
