import { ArrowLeftOutlined, CodeOutlined } from "@ant-design/icons";
import { useRef } from "react";
import { Link } from "react-router-dom";
import CarouselPhotoBackdrop from "../../Components/Common/CarouselPhotoBackdrop";
import PageGlow from "../../Components/Common/PageGlow";

export const panel =
  "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl";
export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400";

export function JobsLayout({ children, backTo, backLabel, backState, wide = false, photoBackdrop = false }) {
  const pageRef = useRef(null);

  return (
    <main ref={pageRef} className="relative isolate min-h-[calc(100svh-var(--app-header-height,0rem))] overflow-clip bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white group-data-[continuous-background=true]/section:bg-none">
      {photoBackdrop && <CarouselPhotoBackdrop scopeRef={pageRef} />}
      <PageGlow className="group-data-[continuous-background=true]/section:hidden" />

      <div className={`mx-auto min-w-0 px-[var(--page-gutter)] pt-[var(--section-content-space,clamp(1.5rem,4vw,4rem))] pb-10 sm:pb-16 ${wide ? "max-w-[90rem]" : "max-w-6xl"}`}>
        {backTo && (
          <Link
            to={backTo}
            state={backState}
            className={`mb-8 inline-flex items-center gap-2 rounded text-sm font-medium text-gray-300 hover:text-white ${focus}`}
          >
            <ArrowLeftOutlined />
            {backLabel}
          </Link>
        )}
        {children}
      </div>
    </main>
  );
}

export function RoleIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/25 to-sky-400/10 text-xl text-indigo-200"
    >
      <CodeOutlined />
    </span>
  );
}
