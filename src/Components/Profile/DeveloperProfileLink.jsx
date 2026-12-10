import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { getProfileOrigin } from "../../Routes/profileOrigin";

export default function DeveloperProfileLink({ userId, children, className = "" }) {
  const signedIn = useSelector((state) => Boolean(state.user));
  const { pathname, search, hash } = useLocation();
  if (!userId) return <span className={className}>{children}</span>;

  const profile = `/profile/${encodeURIComponent(userId)}`;
  const origin = getProfileOrigin(pathname + search + hash)?.state;
  return (
    <Link
      to={signedIn ? profile : "/login"}
      state={signedIn ? origin : { ...origin, profileAfterLogin: profile }}
      className={`rounded hover:text-indigo-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 ${className}`}
    >
      {children}
    </Link>
  );
}
