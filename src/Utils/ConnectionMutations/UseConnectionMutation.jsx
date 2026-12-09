import useAxiosPages from "../../api/useAxiosPages";
import { getRequest, getConnections } from "./ConnectionMutations";

const getNextPageNumber = (lastPage) =>
  lastPage.hasMore ? Number(lastPage.page) + 1 : undefined;

export const useRequestQuery = () => useAxiosPages(getRequest, getNextPageNumber);
export const useConnectionQuery = () => useAxiosPages(getConnections, getNextPageNumber);
