/* eslint-disable react-refresh/only-export-components -- React Router consumes route fragments as configuration. */
import { lazy, Suspense } from "react";
import { Navigate, Route, useMatch } from "react-router-dom";
import Loader from "../Components/Common/Loader/Loader";
import SectionNavigation from "../Components/Common/SectionNavigation";
import MyRequests from "../Components/Connections/MyRequests";
import SentConnectionRequests from "../Components/Connections/SentConnectionRequests";

const CollaborationRequests = lazy(() => import("../Pages/Collaborations/CollaborationRequests"));
const requestTypes = [
  { label: "Connection requests", to: "/requests/connections" },
  { label: "Collaboration requests", to: "/requests/collaborations" },
];

function RequestSection() {
  const match = useMatch("/requests/:type/*");
  const path = match?.params.type === "collaborations" ? "/requests/collaborations" : "/requests/connections";

  return <SectionNavigation label="Request type" links={requestTypes} secondary={{
    label: "Request direction",
    links: [
      { label: "My requests", to: `${path}/mine` },
      { label: "Requests", to: path, end: true },
    ],
  }} />;
}

export const requestRoutes = (
  <Route path="requests" element={<RequestSection />}>
    <Route index element={<Navigate to="connections" replace />} />
    <Route path="connections">
      <Route index element={<MyRequests />} />
      <Route path="mine" element={<SentConnectionRequests />} />
    </Route>
    <Route path="collaborations">
      <Route index element={<Suspense fallback={<Loader />}><CollaborationRequests key="received" direction="received" /></Suspense>} />
      <Route path="mine" element={<Suspense fallback={<Loader />}><CollaborationRequests key="sent" /></Suspense>} />
    </Route>
  </Route>
);
