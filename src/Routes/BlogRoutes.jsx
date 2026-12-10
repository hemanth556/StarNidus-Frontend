/* eslint-disable react-refresh/only-export-components -- React Router consumes the exported route fragments as configuration. */
import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";
import RippleLoader from "../Components/Common/Loader/Loader";
import Blogs from "../Pages/Blogs/Blogs";
import MyPosts from "../Pages/Blogs/MyPosts";

const BlogDetails = lazy(() => import("../Pages/Blogs/BlogDetails"));
const CreateBlog = lazy(() => import("../Pages/Blogs/CreateBlog"));
const EditBlog = lazy(() => import("../Pages/Blogs/EditBlog"));
const SavedBlogs = lazy(() => import("../Pages/Blogs/SavedBlogs"));

export const publicBlogRoutes = (
  <>
    <Route path="/blogs" element={<Blogs />} />
    <Route path="/blogs/:slug" element={
      <Suspense fallback={<RippleLoader />}>
        <BlogDetails />
      </Suspense>
    } />
  </>
);

export const protectedBlogRoutes = (
  <>
    <Route path="blogs/me/posts" element={<MyPosts />} />
    <Route path="blogs/me/saved" element={
      <Suspense fallback={<RippleLoader />}>
        <SavedBlogs />
      </Suspense>
    } />
    <Route path="blogs/me/posts/new" element={
      <Suspense fallback={<RippleLoader />}>
        <CreateBlog />
      </Suspense>
    } />
    <Route path="blogs/me/posts/:postId/edit" element={
      <Suspense fallback={<RippleLoader />}>
        <EditBlog />
      </Suspense>
    } />
  </>
);
