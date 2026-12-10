/* eslint-disable react-refresh/only-export-components -- React Router consumes route fragments as configuration. */
import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";
import Loader from "../Components/Common/Loader/Loader";

const Collaborations = lazy(() => import("../Pages/Collaborations/Collaborations"));
const CollaborationDetails = lazy(() => import("../Pages/Collaborations/CollaborationDetails"));
const CreateCollaboration = lazy(() => import("../Pages/Collaborations/CreateCollaboration"));
const CollaborationRequests = lazy(() => import("../Pages/Collaborations/CollaborationRequests"));

export const publicCollaborationRoutes = (
  <>
    <Route path="/collaborations" element={<Suspense fallback={<Loader />}><Collaborations /></Suspense>} />
    <Route path="/collaborations/:collaborationId" element={<Suspense fallback={<Loader />}><CollaborationDetails /></Suspense>} />
  </>
);

export const protectedCollaborationRoutes = (
  <>
    <Route path="collaborations/new" element={<Suspense fallback={<Loader />}><CreateCollaboration /></Suspense>} />
    <Route path="collaborations/me" element={<Suspense fallback={<Loader />}><Collaborations view="yours" /></Suspense>} />
    <Route path="collaborations/me/saved" element={<Suspense fallback={<Loader />}><Collaborations view="saved" /></Suspense>} />
    <Route path="collaborations/me/requests" element={<Suspense fallback={<Loader />}><CollaborationRequests /></Suspense>} />
    <Route path="collaborations/:collaborationId/requests" element={<Suspense fallback={<Loader />}><CollaborationRequests /></Suspense>} />
  </>
);
