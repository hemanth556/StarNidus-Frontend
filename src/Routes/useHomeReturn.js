import { useLocation } from "react-router-dom";

const homeReturn = { backTo: "/home", backLabel: "Back to home", state: { fromHome: true } };

export default function useHomeReturn() {
  const { state } = useLocation();
  return state?.fromHome === true ? homeReturn : null;
}
