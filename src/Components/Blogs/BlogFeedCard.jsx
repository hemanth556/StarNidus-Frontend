import { ArrowRightOutlined, CommentOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import ContentPostCard from "../Common/ContentPostCard";
import ContentCardAuthor from "../Common/ContentCardAuthor";
import BlogReactions from "./BlogReactions";

const linkClass = "inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400";
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function BlogFeedCard({ post, onUnsave, returnState }) {
  const articlePath = `/blogs/${encodeURIComponent(post.slug)}`;

  return (
    <ContentPostCard
      title={post.title}
      tags={post.tags}
      photos={post.photos}
      excerpt={post.excerpt}
      author={<ContentCardAuthor userId={post.authorId} name={post.authorName} photoUrl={post.authorPhotoUrl} status={post.connectionStatus} subtitle={post.publishedAt && <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>} />}
      actions={(
        <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-slate-700/60 pt-4">
          <BlogReactions postId={post.postId} engagement={post.engagement} onUnsave={onUnsave} />
          <div className="flex flex-wrap gap-4">
            <Link to={`${articlePath}#comments`} state={returnState} className={linkClass}>
              <CommentOutlined aria-hidden="true" /> Comments
            </Link>
            <Link to={articlePath} state={returnState} className={linkClass} aria-label={`Read ${post.title}`}>
              Read post <ArrowRightOutlined aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    />
  );
}
