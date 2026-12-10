/* eslint-disable react-refresh/only-export-components -- React Router consumes route fragments as configuration. */
import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";
import Loader from "../Components/Common/Loader/Loader";

const Projects = lazy(() => import("../Pages/Projects/Projects"));
const ProjectDetails = lazy(() => import("../Pages/Projects/ProjectDetails"));
const ProjectEditPage = lazy(() => import("../Pages/Projects/ProjectEditPage"));

export const publicProjectRoutes = (
  <>
    <Route path="/projects" element={<Suspense fallback={<Loader />}><Projects /></Suspense>} />
    <Route path="/projects/:projectId" element={<Suspense fallback={<Loader />}><ProjectDetails /></Suspense>} />
  </>
);

export const protectedProjectRoutes = (
  <>
    <Route path="projects/me" element={<Suspense fallback={<Loader />}><Projects page="mine" /></Suspense>} />
    <Route path="projects/me/saved" element={<Suspense fallback={<Loader />}><Projects page="saved" /></Suspense>} />
    <Route path="projects/me/new" element={<Suspense fallback={<Loader />}><ProjectEditPage key="new" /></Suspense>} />
    <Route path="projects/me/:projectId/edit" element={<Suspense fallback={<Loader />}><ProjectEditPage /></Suspense>} />
  </>
);
