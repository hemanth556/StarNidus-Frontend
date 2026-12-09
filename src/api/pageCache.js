const cache = new Map();
const initialState = {
  data: undefined,
  error: null,
  isLoading: true,
  isError: false,
  isFetchingNextPage: false,
  hasNextPage: false,
};

function publish(entry, changes) {
  entry.state = { ...entry.state, ...changes };
  entry.listeners.forEach((listener) => listener());
}

export function getPageCache(key) {
  if (!cache.has(key)) {
    cache.set(key, {
      state: initialState,
      listeners: new Set(),
      updatedAt: 0,
      revision: 0,
      pending: null,
    });
  }
  return cache.get(key);
}

async function requestPage(queryFn, pageParam) {
  try {
    return await queryFn({ pageParam });
  } catch {
    // Match the previous configuration's single retry for reads.
    return queryFn({ pageParam });
  }
}

export function loadPages(entry, options, next = false) {
  if (entry.pending) return entry.pending;
  if (next && (!entry.state.hasNextPage || entry.state.isError)) {
    return Promise.resolve(entry.state);
  }

  const revision = entry.revision;
  publish(entry, {
    isLoading: !entry.state.data,
    isFetchingNextPage: next,
    isError: false,
    error: null,
  });

  entry.pending = (async () => {
    try {
      const pages = next ? [...entry.state.data.pages] : [];
      const pageParams = next ? [...entry.state.data.pageParams] : [];
      const count = next ? 1 : Math.max(entry.state.data?.pages.length || 0, 1);
      for (let index = 0; index < count; index += 1) {
        const pageParam = pages.length
          ? options.getNextPageParam(pages.at(-1), pages)
          : options.initialPageParam;
        if (pageParam == null) break;
        pages.push(await requestPage(options.queryFn, pageParam));
        pageParams.push(pageParam);
      }
      if (entry.revision === revision) {
        entry.updatedAt = Date.now();
        publish(entry, {
          data: { pages, pageParams },
          hasNextPage: options.getNextPageParam(pages.at(-1), pages) != null,
        });
      }
    } catch (error) {
      if (entry.revision === revision) publish(entry, { error, isError: true });
    } finally {
      entry.pending = null;
    }
    if (entry.revision !== revision && entry.listeners.size) {
      return loadPages(entry, options);
    }
    publish(entry, { isLoading: false, isFetchingNextPage: false });
    return entry.state;
  })();
  return entry.pending;
}

export function invalidatePages(keys) {
  for (const key of keys) {
    const entry = cache.get(key);
    if (!entry) continue;
    entry.updatedAt = 0;
    entry.revision += 1;
    if (entry.listeners.size) entry.refresh?.();
  }
}

export function clearPageCache() {
  for (const entry of cache.values()) {
    entry.revision += 1;
    entry.updatedAt = 0;
    publish(entry, initialState);
  }
}
