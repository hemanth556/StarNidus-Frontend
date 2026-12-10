import { useRef, useState } from "react";
import { PictureOutlined, PlusOutlined } from "@ant-design/icons";
import Button from "../Common/Button";

const imageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageSize = 5 * 1024 * 1024;

export default function BlogImageFields({ fieldClass, photos, setPhotos, onInsert, uploading, label = "Add photos" }) {
  const nextPhotoId = useRef(0);
  const [message, setMessage] = useState("");

  function handleSelect(event) {
    const files = Array.from(event.target.files);
    event.target.value = "";
    const selected = [];
    const problems = [];

    for (const image of files) {
      if (image.type && !imageTypes.includes(image.type)) {
        problems.push(`${image.name} must be a JPG, PNG, or WebP.`);
      } else if (image.size > maxImageSize) {
        problems.push(`${image.name} exceeds 5 MB.`);
      } else {
        selected.push({ id: nextPhotoId.current++, image, altText: "" });
      }
    }

    setPhotos((current) => [...current, ...selected]);
    setMessage(problems.join(" "));
  }

  function updateDescription(id, altText) {
    setPhotos((current) => current.map((photo) => photo.id === id ? { ...photo, altText } : photo));
  }

  function removePhoto(id) {
    setPhotos((current) => current.filter((photo) => photo.id !== id));
    setMessage("");
  }

  async function handleInsert() {
    if (uploading) return;

    const missingDescription = photos.find((photo) => !photo.altText.trim());
    if (missingDescription) {
      setMessage(`Add a photo description for ${missingDescription.image.name}.`);
      return;
    }

    setMessage("");
    const { insertedCount, errorMessage } = await onInsert(photos);
    setPhotos((current) => current.slice(insertedCount));
    setMessage(errorMessage);
  }

  return (
    <div className="space-y-3 border-t border-slate-700/60 pt-5">
      <label className="flex cursor-pointer flex-wrap items-center gap-3 rounded-2xl border border-dashed border-indigo-400/35 bg-indigo-400/5 px-4 py-4 transition-colors hover:border-indigo-400/65 hover:bg-indigo-400/10 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-300 has-disabled:cursor-not-allowed has-disabled:opacity-60">
        <input
          type="file"
          accept={imageTypes.join(",")}
          multiple
          onChange={handleSelect}
          className="sr-only"
        />
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-lg text-indigo-200">
          <PictureOutlined />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-indigo-100">{label}</span>
          <span className="mt-0.5 block text-xs text-slate-400">JPG, PNG, or WebP up to 5 MB each</span>
        </span>
        <PlusOutlined aria-hidden="true" className="text-sm text-indigo-200" />
      </label>
      {photos.length > 0 && (
        <ul className="space-y-3">
          {photos.map(({ id, image, altText }) => (
            <li key={id} className="space-y-2 rounded-xl border border-slate-700/65 bg-[#0e121d] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="min-w-0 break-all text-sm font-medium text-slate-200">{image.name}</p>
                <button
                  type="button"
                  aria-label={`Remove ${image.name}`}
                  className="rounded px-2 py-1 text-sm text-indigo-200 hover:text-white focus-visible:outline-2"
                  onClick={() => removePhoto(id)}
                >
                  Remove
                </button>
              </div>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-gray-200">Photo description</span>
                <input
                  value={altText}
                  onChange={(event) => updateDescription(id, event.target.value)}
                  maxLength={160}
                  className={fieldClass}
                  placeholder="For example, a screenshot of the mobile dashboard"
                />
              </label>
            </li>
          ))}
        </ul>
      )}
      {message && <p role="alert" className="text-sm text-red-300">{message}</p>}
      {photos.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={handleInsert} loading={uploading}>
            Upload selected photos ({photos.length})
          </Button>
          <p className="text-sm text-gray-400">Upload or remove the selected photos before saving.</p>
        </div>
      )}
    </div>
  );
}
