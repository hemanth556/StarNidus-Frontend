import { useCallback, useEffect, useRef, useState } from "react";

export default function usePaginatedList(getPage, getNextPageNumber) {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);
  const activeRequest = useRef(null);

  const loadPage = useCallback(async (pageNumber, append = false) => {
    if (append && activeRequest.current) return;
    activeRequest.current?.abort();

    const controller = new AbortController();
    activeRequest.current = controller;
    setError(null);
    setIsLoading(!append);
    setIsFetchingNextPage(append);
    if (!append) setPages([]);

    try {
      const page = await getPage(pageNumber, controller.signal);
      if (!controller.signal.aborted) {
        setPages((previous) => append ? [...previous, page] : [page]);
      }
    } catch (requestError) {
      if (!controller.signal.aborted) setError(requestError);
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        setIsLoading(false);
        setIsFetchingNextPage(false);
      }
    }
  }, [getPage]);

  const refetch = useCallback(() => loadPage(1), [loadPage]);

  useEffect(() => {
    refetch();
    return () => {
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, [refetch]);

  const nextPageNumber = pages.length
    ? getNextPageNumber(pages.at(-1), pages)
    : undefined;
  const fetchNextPage = useCallback(() => {
    if (!error && nextPageNumber != null) return loadPage(nextPageNumber, true);
  }, [error, loadPage, nextPageNumber]);

  return {
    pages,
    error,
    isError: Boolean(error),
    isLoading,
    isFetchingNextPage,
    hasNextPage: nextPageNumber != null,
    fetchNextPage,
    refetch,
  };
}
