import { useLocation } from "react-router-dom";

const reviewRoute = /^\/employer\/companies\/[a-f0-9]{24}\/jobs\/[a-f0-9]{24}\/applications(?:\?[^#]*)?(?:#application-[a-f0-9]{24})?$/i;

export function getHiringReviewReturn(state) {
  const path = state?.hiringReviewReturn;
  if (typeof path !== "string" || !reviewRoute.test(path)) return null;

  const page = Number.isSafeInteger(state.hiringReviewPage) && state.hiringReviewPage > 1 ? state.hiringReviewPage : 1;
  return {
    backTo: path,
    backLabel: "Back to applications",
    backState: { restoreApplicationPage: page },
    state: { hiringReviewReturn: path, hiringReviewPage: page },
  };
}

export default function useHiringReviewReturn() {
  return getHiringReviewReturn(useLocation().state);
}
