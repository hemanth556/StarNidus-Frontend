import DeveloperProfileLink from "../Profile/DeveloperProfileLink";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function BlogPostMeta({ post, showTags = true }) {
  return (
    <div className="space-y-3">
      <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-400">
        <DeveloperProfileLink userId={post.authorId} className="text-indigo-200">{post.authorName ?? "Author unavailable"}</DeveloperProfileLink>
        {post.publishedAt && (
          <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
        )}
      </p>
      {showTags && post.tags?.length > 0 && (
        <ul aria-label="Topics" className="flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <li key={`${tag}-${index}`} className="break-all rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
