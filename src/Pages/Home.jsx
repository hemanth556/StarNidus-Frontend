import { useCallback, useEffect, useState } from "react";
import UserCards from "../Components/Common/Usercard/FeedCards";
import Loader from "../Components/Common/Loader/Loader";
import { useToast } from "../ContextApi/Toastprovider";
import { getFeed, sendInterest } from "../api/feed";
import usePaginatedList from "../hooks/usePaginatedList";
import ErrorState from "../Components/Common/ErroeState";
import EmptyState from "../Components/Common/EmptyState";

function getNextFeedPage(lastPage, pages) {
  if (lastPage.data?.length && pages.length < lastPage.totalPages) {
    return pages.length + 1;
  }
}

function Home() {
  const { addToast } = useToast();

  const {
    pages,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch
  } = usePaginatedList(getFeed, getNextFeedPage);

  const [swipedIds, setSwipedIds] = useState([]);
  const users = new Map(
    pages.flatMap((page) => page.data || []).map((user) => [user._id, user])
  );
  const feed = [...users.values()].filter((user) => !swipedIds.includes(user._id));

  useEffect(() => {
    if (feed.length <= 2 && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [feed.length, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleSwipe = useCallback(async (direction, user) => {
    const status = direction === "right" ? "interested" : "ignored";
    setSwipedIds((ids) => [...ids, user._id]);

    try {
      await sendInterest({ status, id: user._id });
    } catch (error) {
      setSwipedIds((ids) => ids.filter((id) => id !== user._id));
      addToast({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Failed to update swipe action",
      });
    }
  }, [addToast]);

  if (isLoading) {
    return <Loader type="skeleton" />;
  }

  if (isError) {
    return (
      <ErrorState message={error?.response?.data?.message ||error?.message || "Failed to load feed"} onRetry={refetch}/>
    );
  }

  if (!feed.length && hasNextPage) {
    return <Loader type="page" />;
  }

 if (!feed.length && !isFetchingNextPage && !hasNextPage) {
  return (
    <EmptyState
      title="No Users"
      message="You have interacted with all. Kindly wait for new users."
    />
  );
}

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center overflow-hidden">
      <UserCards
        key={feed[0]?._id}
        user={feed[0]}
        onSwipe={handleSwipe}
      />

      {isFetchingNextPage && (
        <div className="fixed bottom-6 right-6">
          <Loader type="button" text="Loading more..." />
        </div>
      )}
    </div>
  );
}

export default Home;
