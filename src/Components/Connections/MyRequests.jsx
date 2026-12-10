
import { useEffect, useMemo, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  UserAddOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons";

import Button from "../Common/Button";
import EmptyState from "../Common/EmptyState";
import Loader from "../Common/Loader/Loader";
import { getRequests, getNextConnectionPage, updateConnection } from "../../api/connections";
import usePaginatedList from "../../hooks/usePaginatedList";
import ErrorState from "../Common/ErroeState";
import { useToast } from "../../ContextApi/Toastprovider";
import DeveloperProfileLink from "../Profile/DeveloperProfileLink";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200&h=200&fit=crop&auto=format";

export default function MyRequests() {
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
  } = usePaginatedList(getRequests, getNextConnectionPage);
  const { addToast } = useToast();
  const [isUpdatingRequest, setIsUpdatingRequest] = useState(false);

  const requests = useMemo(() => {
    return (
      pages.flatMap((page) =>
        (page?.data || []).map((request) => {
          const user = request?.fromUserId;

          return {
            id: request?._id,
            userId: user?._id,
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

  const totalRequests = pages[0]?.totalRequests || 0;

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

  const handleClick = async (payload) => {
    if (isUpdatingRequest) return;

    setIsUpdatingRequest(true);
    try {
      const data = await updateConnection(payload);
      addToast({ type: "success", message: data.message });
      await refetch();
    } catch (error) {
      addToast({
        type: "error",
        message: error?.response?.data?.message || error?.message || "Failed to update the request",
      });
    } finally {
      setIsUpdatingRequest(false);
    }
  };

  if (isLoading) {
    return <Loader type="connections" />;
  }

 if (isError) {
  return (
    <ErrorState
      title="Failed to load requests"
      message={
        error?.response?.data?.message ||
       
        "Something went wrong while fetching  requests."
      }
      onRetry={refetch}
      
    />
  );
}

  if (requests.length === 0) {
    return (
     
        <EmptyState
          title="No New Requests"
          message="You’re all caught up. New connection requests will appear here."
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
              Match Requests
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Connection Requests
            </h1>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Review developers who want to connect with you.
            </p>
          </div>

          <div className="text-sm text-gray-400">
            {totalRequests} {totalRequests === 1 ? "request" : "requests"}
          </div>
        </div>
        

        <div className="space-y-4">
          <AnimatePresence>
            {requests.map((user) => (
              <Motion.div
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
                        <UserAddOutlined />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-white">
                        <DeveloperProfileLink userId={user.userId}>{user.name || "Unknown Developer"}</DeveloperProfileLink>
                        {user.age ? (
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
                    <Button
                      variant="error"
                       onClick={() => {
                        const payLoad = {
                          status:"rejected",
                          id:user.id
                        }
                        handleClick(payLoad)
                      }}
                      loading={isUpdatingRequest}
                      disabled={isUpdatingRequest}
                      className="min-w-[100px]"
                     
                    >
                      <span className="inline-flex items-center gap-2">
                        <CloseOutlined />
                        Reject
                      </span>
                    </Button>

                    <Button
                      variant="success"
                      className="min-w-[100px]"
                      onClick={() => {
                        const payLoad = {
                          status:"accepted",
                          id:user.id
                        }
                        handleClick(payLoad)
                      }}
                      loading={isUpdatingRequest}
                      disabled={isUpdatingRequest}
                    >
                      <span className="inline-flex items-center gap-2">
                        <CheckOutlined />
                        Accept
                      </span>
                    </Button>
                  </div>
                </div>
              </Motion.div>
            ))}
          </AnimatePresence>

          <div ref={observerRef} className="h-8" />

          {isFetchingNextPage && (
            <div className=" w-full item-center flex justify-center">
              <Loader type="loadMore" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
