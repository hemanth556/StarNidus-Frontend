const labels = {
  blogs: "Back to blogs",
  projects: "Back to projects",
  collaborations: "Back to collaborations",
  connections: "Back to connections",
  requests: "Back to requests",
};

export function getProfileOrigin(path) {
  if (typeof path !== "string") return null;
  const match = path.match(/^\/(blogs|projects|collaborations|connections|requests)(?:\/[^/?#\\]+)*\/?(?:[?#].*)?$/);
  if (!match) return null;
  return { backTo: path, backLabel: labels[match[1]], state: { profileOrigin: path } };
}

export function getProfileAfterLogin(path) {
  return typeof path === "string" && /^\/profile\/[a-f0-9]{24}$/i.test(path) ? path : null;
}

export function getProfileLoginState(state) {
  const profileAfterLogin = getProfileAfterLogin(state?.profileAfterLogin);
  if (!profileAfterLogin) return undefined;
  return { ...getProfileOrigin(state?.profileOrigin)?.state, profileAfterLogin };
}
