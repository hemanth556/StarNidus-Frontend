import { NavLink, Outlet } from "react-router-dom";
import PageGlow from "./PageGlow";

const tabClass = "relative flex min-h-11 items-center justify-center rounded-md px-1.5 text-center text-xs font-medium leading-snug text-slate-400 transition-colors after:absolute after:inset-x-1.5 after:-bottom-px after:h-0.5 after:rounded-full after:bg-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 aria-[current=page]:text-white aria-[current=page]:after:bg-indigo-400 sm:px-3 sm:text-sm";
const optionClass = "flex min-h-9 flex-1 items-center justify-center whitespace-nowrap rounded-[0.65rem] px-3 text-xs font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 aria-[current=page]:bg-slate-800 aria-[current=page]:text-white aria-[current=page]:shadow-sm sm:text-sm";
const groupedBar = "mx-auto flex max-w-4xl flex-col gap-3 rounded-2xl border border-slate-800 px-3 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-5 sm:px-5";
const centeredBar = "mx-auto w-full max-w-sm justify-between rounded-2xl border border-slate-800 px-3 py-1 sm:px-4";

function NavigationLinks({ links, className }) {
  return links.map(({ to, label, end }) => (
    <NavLink key={to} to={to} end={end} className={className}>{label}</NavLink>
  ));
}

export default function SectionNavigation({ label, links, secondary }) {
  return (
    <div className="group/section relative isolate bg-gradient-to-br from-gray-900 via-gray-950 to-black [--section-content-space:1.75rem]" data-continuous-background="true">
      <PageGlow />
      <div className="mx-auto max-w-6xl px-[var(--page-gutter)] pt-4 sm:pt-5">
        <div className={secondary ? groupedBar : undefined}>
          <nav aria-label={label} className={`flex min-w-0 items-stretch gap-1 sm:gap-3 ${secondary ? "border-b border-slate-800 sm:border-0" : centeredBar}`}>
            <NavigationLinks links={links} className={tabClass} />
          </nav>
          {secondary && (
            <nav aria-label={secondary.label} className="flex w-full shrink-0 items-center gap-0.5 rounded-xl bg-slate-950 p-1 sm:w-auto">
              <NavigationLinks links={secondary.links} className={optionClass} />
            </nav>
          )}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
