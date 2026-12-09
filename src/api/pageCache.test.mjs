import test from "node:test";
import assert from "node:assert/strict";
import { getPageCache, loadPages, invalidatePages, clearPageCache } from "./pageCache.js";

const options = (queryFn) => ({
  queryFn,
  initialPageParam: 1,
  getNextPageParam: (page) => page?.hasMore ? page.page + 1 : undefined,
});

test("deduplicates requests, appends pages and refetches loaded pages", async () => {
  const calls = [];
  const config = options(async ({ pageParam }) => {
    calls.push(pageParam);
    return { page: pageParam, hasMore: pageParam < 2 };
  });
  const entry = getPageCache("pagination-test");
  await Promise.all([loadPages(entry, config), loadPages(entry, config)]);
  assert.deepEqual(calls, [1]);
  await loadPages(entry, config, true);
  assert.deepEqual(entry.state.data.pageParams, [1, 2]);
  assert.equal(entry.state.hasNextPage, false);
  await loadPages(entry, config, true);
  assert.deepEqual(calls, [1, 2]);
  await loadPages(entry, config);
  assert.deepEqual(calls, [1, 2, 1, 2]);
});

test("retries failed reads once and recovers with explicit refetch", async () => {
  let calls = 0;
  const entry = getPageCache("retry-test");
  const failure = new Error("Offline");
  await loadPages(entry, options(async () => { calls += 1; throw failure; }));
  assert.equal(calls, 2);
  assert.equal(entry.state.error, failure);
  assert.equal(entry.state.isLoading, false);
  await loadPages(entry, options(async () => ({ page: 1, hasMore: false })));
  assert.equal(entry.state.isError, false);
  assert.equal(entry.state.error, null);
});

test("invalidation during a pending read discards its response and refreshes", async () => {
  let resolve;
  let calls = 0;
  const entry = getPageCache("invalidate-test");
  const config = options(() => {
    calls += 1;
    if (calls === 1) return new Promise((done) => { resolve = done; });
    return Promise.resolve({ page: 1, hasMore: false, value: "fresh" });
  });
  entry.listeners.add(() => {});
  entry.refresh = () => loadPages(entry, config);
  const pending = loadPages(entry, config);
  invalidatePages(["invalidate-test"]);
  resolve({ page: 1, hasMore: false, value: "old" });
  await pending;
  assert.equal(calls, 2);
  assert.equal(entry.state.data.pages[0].value, "fresh");
  entry.listeners.clear();
});

test("clearing session data prevents a pending response from repopulating it", async () => {
  let resolve;
  const entry = getPageCache("session-test");
  const pending = loadPages(entry, options(() => new Promise((done) => { resolve = done; })));
  clearPageCache();
  resolve({ page: 1, hasMore: false });
  await pending;
  assert.equal(entry.state.data, undefined);
});
