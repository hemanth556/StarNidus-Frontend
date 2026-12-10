import { getNextConnectionPage, getSentConnectionRequests } from "../../api/connections";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout, panel } from "../../Pages/Jobs/JobsLayout";
import Button from "../Common/Button";
import ContentCardAuthor from "../Common/ContentCardAuthor";
import EmptyState from "../Common/EmptyState";
import ErrorState from "../Common/ErroeState";
import Loader from "../Common/Loader/Loader";

const statuses = { interested: "Pending", accepted: "Accepted", rejected: "Declined" };

export default function SentConnectionRequests() {
  const { pages, isLoading, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    usePaginatedList(getSentConnectionRequests, getNextConnectionPage);
  const requests = [...new Map(pages.flatMap(({ data }) => data.map((request) => [request._id, request]))).values()];

  return (
    <JobsLayout>
      <section className="mx-auto max-w-4xl space-y-5">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">My connection requests</h1>
          <p className="mt-2 text-sm leading-6 text-slate-300">Track the requests you’ve sent.</p>
        </header>
        {isLoading && <Loader type="connections" />}
        {!isLoading && !isError && requests.length === 0 && <EmptyState title="No sent connection requests" message="Connection requests you send will appear here." />}
        {requests.length > 0 && (
          <ul aria-label="Sent connection requests" className="space-y-3">
            {requests.map(({ _id, toUserId: person, status }) => (
              <li key={_id} className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-5 ${panel}`}>
                <ContentCardAuthor
                  userId={person?._id}
                  name={[person?.firstName, person?.lastName].filter(Boolean).join(" ") || "Developer unavailable"}
                  photoUrl={person?.photoUrl}
                  subtitle={person?.role}
                  className="min-w-0"
                />
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-100">{statuses[status]}</span>
              </li>
            ))}
          </ul>
        )}
        {isError && <ErrorState title="Could not load sent requests" onRetry={refetch} height="min-h-[12rem]" />}
        {hasNextPage && !isError && <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more requests</Button>}
      </section>
    </JobsLayout>
  );
}
