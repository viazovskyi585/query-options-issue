import { queryOptions } from "@tanstack/vue-query";
import type { FeedPost } from "./types";

export function createPostsQueries() {
  function feedPosts() {
    return queryOptions({
      queryKey: ["hello", "world"],
      queryFn: () => {
        return [] as FeedPost[];
      },
    });
  }

  function feedPostsWoOptions() {
    return {
        queryKey: ["hello", "world"],
        queryFn: () => {
            return [] as FeedPost[];
        },
    };
  }

  return {
    feedPosts,
    feedPostsWoOptions,
  };
}
