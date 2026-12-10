export default function connectionSearchPath(scope, query) {
  const params = new URLSearchParams();
  if (scope === "discover") params.set("scope", scope);
  if (query) params.set("q", query);
  return params.size ? `/connections?${params}` : "/connections";
}
