import useAxiosPages from "../../api/useAxiosPages";
import useAxiosMutation from "../../api/useAxiosMutation";
import { getExploreFeed, sendIntrest } from "./FeedMutations";

const getFeedPage = (page, signal) => getExploreFeed({ page, limit: 10 }, signal);

const getNextPageNumber = (lastPage, pages) =>
  lastPage.data?.length && pages.length < lastPage.totalPages
    ? pages.length + 1
    : undefined;

export const UseExploreFeed = () => useAxiosPages(getFeedPage, getNextPageNumber);
export const useSendinterest = () => useAxiosMutation({ mutationFn: sendIntrest });
