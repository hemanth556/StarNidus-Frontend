import { defaultUrlTransform } from "react-markdown";

function collectPhotos(parent, photos, link) {
  if (!parent.children) return false;
  let movedPhoto = false;

  parent.children = parent.children.filter((child) => {
    if (child.type !== "element") return true;

    if (child.tagName === "img") {
      const src = defaultUrlTransform(child.properties?.src ?? "");
      if (src) photos.push(link ? { ...link, children: [child] } : child);
      movedPhoto = true;
      return false;
    }

    if (!collectPhotos(child, photos, child.tagName === "a" ? child : link)) return true;
    movedPhoto = true;
    return child.children.some((node) => node.type !== "text" || node.value.trim());
  });

  return movedPhoto;
}

export default function blogPhotoLayout() {
  return (tree) => {
    const photos = [];
    collectPhotos(tree, photos);

    const body = { type: "element", tagName: "blog-article-body", properties: {}, children: tree.children };
    const header = { type: "element", tagName: "blog-article-header", properties: {}, children: [] };
    tree.children = [header];

    if (photos.length > 0) {
      tree.children.push({ type: "element", tagName: "blog-article-photos", properties: {}, children: photos });
    }

    tree.children.push(body);
  };
}
