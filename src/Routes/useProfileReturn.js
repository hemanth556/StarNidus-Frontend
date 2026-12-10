import { useLocation } from "react-router-dom";
import { getHiringReviewReturn } from "./useHiringReviewReturn";
import { getProfileOrigin } from "./profileOrigin";

const profileRoute = /^\/profile(?:\/[a-f0-9]{24})?(?:\?[^#]*)?$/i;

export default function useProfileReturn() {
  const { state } = useLocation();
  const path = state?.profileReturn;
  if (typeof path !== "string" || !profileRoute.test(path)) return null;

  const backState = getHiringReviewReturn(state)?.state ?? getProfileOrigin(state?.profileOrigin)?.state;
  return { backTo: path, backLabel: "Back to profile", backState, state: { ...backState, profileReturn: path } };
}
