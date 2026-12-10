import Markdown from "react-markdown";
import PostPhotoCarousel from "../Common/PostPhotoCarousel";
import blogPhotoLayout from "./blogPhotoLayout";

const rehypePlugins = [blogPhotoLayout];

function BlogArticlePhotos({ node }) {
  const photos = node.children.map((child) => {
    const isLink = child.tagName === "a";
    const image = isLink ? child.children[0] : child;

    return { url: image.properties.src, alt: image.properties.alt, href: isLink ? child.properties.href : undefined };
  });

  return (
    <section aria-label="Article photos" className="mb-6 overflow-hidden rounded-2xl border border-slate-700/65 sm:mb-8">
      <PostPhotoCarousel photos={photos} />
    </section>
  );
}

const markdownComponents = {
  "blog-article-photos": BlogArticlePhotos,
  "blog-article-body": ({ children }) => (
    <div className="space-y-4 break-words leading-7 text-gray-300 [&_h1]:text-2xl [&_h2]:text-xl [&_h3]:text-lg [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_a]:text-indigo-200 [&_a]:underline [&_a]:underline-offset-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-black/40 [&_pre]:p-4 [&_blockquote]:border-l-2 [&_blockquote]:border-indigo-400/40 [&_blockquote]:pl-4">
      {children}
    </div>
  ),
};

export default function BlogMarkdown({ body, header }) {
  const components = {
    ...markdownComponents,
    "blog-article-header": () => header,
  };

  return (
    <Markdown skipHtml rehypePlugins={rehypePlugins} components={components}>{body}</Markdown>
  );
}
