export const inputClass = "w-full rounded-xl border border-slate-700 bg-[#0b0f19] px-4 py-3 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none";
export const linkClass = "inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4";
export const panelClass = "min-w-0 rounded-3xl border border-slate-700/65 bg-[#111521] p-5 sm:p-7";
export const nextPage = (page) => page.hasMore ? page.page + 1 : undefined;

export const roleStatus = { open: "Open", filled: "Filled", closed: "Closed" };
export const requestStatus = { pending: "Pending", accepted: "Accepted", declined: "Declined", withdrawn: "Withdrawn", left: "Left" };
