import { useRef, useState } from "react";
import { EyeOutlined, SaveOutlined, SendOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { saveProject, uploadProjectScreenshot } from "../../api/projects";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import BlogImageFields from "../Blogs/BlogImageFields";
import BlogPostDialog from "../Blogs/BlogPostDialog";
import Button from "../Common/Button";
import { ProjectAccountFields, projectControl, ProjectFormFields, ProjectLinksFields } from "./ProjectFormFields";
import ProjectOverview from "./ProjectOverview";

const maxScreenshots = 12;
const initialValues = (project) => ({
  title: project?.title ?? "", problem: project?.problem ?? "", solution: project?.solution ?? "",
  techStack: project?.techStack?.join(", ") ?? "", features: project?.features?.join("\n") ?? "",
  body: project?.body ?? "", githubUrl: project?.githubUrl ?? "", liveUrl: project?.liveUrl ?? "",
});
const splitUnique = (value, delimiter) => [...new Set(value.split(delimiter).map((item) => item.trim()).filter(Boolean))];

export default function ProjectEditor({ initialProject }) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [values, setValues] = useState(() => initialValues(initialProject));
  const [accounts, setAccounts] = useState(() => (initialProject?.testAccounts ?? []).map((account, id) => ({ ...account, id })));
  const nextAccountId = useRef(accounts.length);
  const [screenshots, setScreenshots] = useState(initialProject?.screenshots ?? []);
  const [photos, setPhotos] = useState([]);
  const [message, setMessage] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [pendingPublish, setPendingPublish] = useState(null);

  const upload = useAxiosMutation({
    mutationFn: async (queue) => {
      const uploaded = [];
      const available = maxScreenshots - screenshots.length;
      if (queue.length > available) return { uploaded, errorMessage: `Remove extra files to keep at most ${maxScreenshots} screenshots.` };

      for (const { image, altText } of queue) {
        try {
          const { url } = await uploadProjectScreenshot(image);
          uploaded.push({ url, alt: altText.trim() });
        } catch (error) {
          return { uploaded, errorMessage: error.response?.data?.message || `Could not upload ${image.name}. Try again.` };
        }
      }
      return { uploaded, errorMessage: "" };
    },
    onSuccess: ({ uploaded }) => setScreenshots((current) => [...current, ...uploaded]),
  });

  async function uploadPhotos(queue) {
    try {
      const { uploaded, errorMessage } = await upload.mutateAsync(queue);
      return { insertedCount: uploaded.length, errorMessage };
    } catch {
      return { insertedCount: 0, errorMessage: "Could not upload screenshots. Try again." };
    }
  }

  const save = useAxiosMutation({
    mutationFn: saveProject,
    onSuccess: (project, { publish }) => {
      addToast({ type: "success", message: publish ? "Project published." : "Project saved." });
      navigate(project.status === "published" ? "/projects/me?status=published" : "/projects/me", { replace: true });
    },
  });

  const details = {
    ...values,
    techStack: splitUnique(values.techStack, ","),
    features: splitUnique(values.features, /\r?\n/),
    screenshots,
  };
  const busy = save.isPending || upload.isPending;
  const published = initialProject?.status === "published";

  function submit(event) {
    event.preventDefault();
    if (busy || photos.length) return;
    if (!screenshots.length) {
      setMessage("Upload at least one screenshot before saving your project.");
      return;
    }

    const publish = event.nativeEvent.submitter?.value === "publish" && !published;
    const data = {
      ...details,
      id: initialProject?._id,
      expectedUpdatedAt: initialProject?.updatedAt,
      testAccounts: accounts.map(({ role, username, password }) => ({ role, username, password })),
      publish,
    };

    setMessage("");
    if (publish) setPendingPublish(data);
    else save.mutate(data);
  }

  function addAccount() {
    const id = nextAccountId.current++;
    setAccounts((current) => [...current, { id, role: "", username: "", password: "" }]);
  }

  function updateAccount(id, key, value) {
    setAccounts((current) => current.map((account) => account.id === id ? { ...account, [key]: value } : account));
  }

  function updateValue(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  const error = message || save.error?.response?.data?.message || (save.error && "Could not save the project. Try again.");

  return (
    <form onSubmit={submit}>
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-slate-700/60 pb-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{initialProject ? "Edit project" : "New project"}</h1>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="primary" disabled={busy || photos.length > 0}><SaveOutlined /> {initialProject ? "Save changes" : "Save draft"}</Button>
          {!published && <Button type="submit" value="publish" variant="primary" disabled={busy || photos.length > 0} className="border-indigo-400/60! bg-indigo-600! text-white! hover:bg-indigo-500!"><SendOutlined /> Publish project</Button>}
        </div>
      </header>
      {error && <p role="alert" className="mb-5 rounded-xl border border-red-400/25 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
      <div className="mb-4 xl:hidden">
        <Button aria-expanded={showPreview} onClick={() => setShowPreview((current) => !current)}><EyeOutlined /> {showPreview ? "Hide preview" : "Show preview"}</Button>
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <fieldset disabled={busy} className="min-w-0 space-y-5">
          <ProjectFormFields values={values} onChange={updateValue} />
          <section aria-label="Project links and screenshots" className="space-y-5 rounded-3xl border border-slate-700/65 bg-[#111521] p-5 sm:p-7">
            <ProjectLinksFields values={values} onChange={updateValue} />
            <h2 className="font-semibold">Screenshots <span className="text-sm font-normal text-slate-400">({screenshots.length} / {maxScreenshots})</span></h2>
            <p className="text-sm text-slate-400">Upload at least one screenshot.</p>
            {screenshots.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {screenshots.map((photo, index) => (
                  <li key={`${photo.url}-${index}`} className="overflow-hidden rounded-xl border border-slate-700/65">
                    <img src={photo.url} alt={photo.alt} className="aspect-video w-full bg-slate-950 object-contain" />
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                      <span className="break-words text-slate-300">{photo.alt}</span>
                      <button type="button" onClick={() => setScreenshots((current) => current.filter((_, position) => position !== index))} className="rounded text-red-300 hover:text-red-200" aria-label={`Remove screenshot ${index + 1}`}>Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <BlogImageFields fieldClass={projectControl} photos={photos} setPhotos={setPhotos} onInsert={uploadPhotos} uploading={upload.isPending} label="Add screenshots" />
          </section>
          <ProjectAccountFields accounts={accounts} onAdd={addAccount} onChange={updateAccount} onRemove={(id) => setAccounts((current) => current.filter((account) => account.id !== id))} />
        </fieldset>
        <aside aria-label="Project preview" className={`${showPreview ? "block" : "hidden"} order-first min-w-0 self-start rounded-3xl border border-slate-700/65 bg-[#10141f] p-5 sm:p-7 xl:order-none xl:block`}>
          <ProjectOverview project={details} preview />
        </aside>
      </div>
      {pendingPublish && (
        <BlogPostDialog heading="Publish this project?" confirmText="Publish project" onCancel={() => setPendingPublish(null)} onConfirm={() => {
          save.mutate(pendingPublish);
          setPendingPublish(null);
        }}>
          The project will appear in the public Projects feed{accounts.length > 0 ? ", and signed-in readers can view its demo accounts" : ""}.
        </BlogPostDialog>
      )}
    </form>
  );
}
