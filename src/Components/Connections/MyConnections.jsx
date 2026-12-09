import { useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserOutlined, EyeOutlined, MessageOutlined } from "@ant-design/icons";

import Button from "../Common/Button";
import EmptyState from "../Common/EmptyState";
import Loader from "../Common/Loader/Loader";
import ErrorState from "../Common/ErroeState";
import { getConnections, getNextConnectionPage } from "../../api/connections";
import usePaginatedList from "../../hooks/usePaginatedList";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200&h=200&fit=crop&auto=format";

export default function MyConnections() {
  const observerRef = useRef(null);

  const {
    pages,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePaginatedList(getConnections, getNextConnectionPage);

  const connections = useMemo(() => {
    return (
      pages.flatMap((page) =>
        (page?.data || []).map((connection) => {
          const user = connection?.connectedUser || connection?.user || connection;

          return {
            id: user?._id || connection?._id,
            name: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
            age: user?.age,
            photo: user?.photoUrl || DEFAULT_AVATAR,
            role: user?.role,
            skills: user?.skills || [],
            location: user?.location,
          };
        })
      ) || []
    );
  }, [pages]);

  const totalConnections = pages[0]?.totalConnections || connections.length;

  useEffect(() => {
    const target = observerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0].isIntersecting;

        if (isVisible && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1 }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return <Loader type="connections" />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load connections"
        message={
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while fetching your connections."
        }
        onRetry={() => refetch()}
      />
    );
  }

  if (connections.length === 0) {
    return (
        <EmptyState
          title="No Connections Yet"
          message="Once you start matching with developers, they’ll appear here."
        />
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-900 via-gray-950 to-black px-4 py-10 text-white">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(99,102,241,0.8)]" />
              Developer Network
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              My Connections
            </h1>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              People you’ve matched and can collaborate with.
            </p>
          </div>

          <div className="text-sm text-gray-400">
            {totalConnections}{" "}
            {totalConnections === 1 ? "connection" : "connections"}
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {connections.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition hover:border-white/20 sm:p-5"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/[0.03] to-sky-400/0 opacity-0 transition group-hover:opacity-100" />

                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative">
                      <img
                        src={user.photo}
                        alt={user.name || "Developer"}
                        className="h-14 w-14 rounded-full border border-white/10 object-cover sm:h-16 sm:w-16"
                        onError={(e) => {
                          e.currentTarget.src = DEFAULT_AVATAR;
                        }}
                      />

                      <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-gray-900 text-[10px] text-indigo-300">
                        <UserOutlined />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-white">
                        {user.name || "Unknown Developer"}
                        {user.age !== null && user.age !== undefined ? (
                          <span className="text-white/60">, {user.age}</span>
                        ) : null}
                      </h2>

                      <p className="mt-1 truncate text-sm text-gray-400">
                        {user.role || "Developer"}
                        {user.location ? ` • ${user.location}` : ""}
                      </p>

                   
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                    <Button variant="default" className="min-w-[100px]">
                      <span className="inline-flex items-center gap-2">
                        <MessageOutlined />
                        Message
                      </span>
                    </Button>

                    <Button variant="primary" className="min-w-[100px]">
                      <span className="inline-flex items-center gap-2">
                        <EyeOutlined />
                        View
                      </span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div ref={observerRef} className="h-8" />

          {isFetchingNextPage && (
            <div className="flex w-full justify-center">
              <Loader type="loadMore" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}