import { useCallback, useMemo, useState } from "react";
import Cropper from "react-easy-crop";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import Button from "../Button";
import { CloseOutlined } from "@ant-design/icons";

export default function ImageCropModal({
  image,
  open,
  onClose,
  onSave,
  aspect = 1,
  cropShape = "round", // "rect" | "round"
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const title = useMemo(
    () => (cropShape === "round" ? "Adjust Profile Photo" : "Adjust Image"),
    [cropShape]
  );

  const handleCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleSave = useCallback(() => {
    if (!croppedAreaPixels) return;
    onSave?.(croppedAreaPixels);
  }, [croppedAreaPixels, onSave]);

  if (!open || !image) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4">
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#0b1220] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-semibold">{title}</h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close crop modal"
          >
            <CloseOutlined />
          </button>
        </div>

        <div className="relative h-[clamp(8rem,46dvh,26rem)] w-full bg-black">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            cropShape={cropShape}
            showGrid={false}
            objectFit="contain"
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={handleCropComplete}
          />
        </div>

        <div className="space-y-4 px-5 py-5">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm text-gray-300">
              <span>Zoom</span>
              <span>{zoom.toFixed(1)}x</span>
            </div>

            <Slider
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(value) => setZoom(Number(value))}
              trackStyle={{ backgroundColor: "#6366f1", height: 6 }}
              railStyle={{ backgroundColor: "rgba(255,255,255,0.15)", height: 6 }}
              handleStyle={{
                borderColor: "#818cf8",
                backgroundColor: "#818cf8",
                opacity: 1,
              }}
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>

            <Button variant="accent" className="bg-indigo-500" onClick={handleSave}>
              Save Crop
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
