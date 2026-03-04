<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';
import { createPostsQueries } from './queries';

const postsQueries = createPostsQueries();

const { data: feedPosts } = useQuery(postsQueries.feedPosts());
const { data: feedPostsWoOptions } = useQuery(postsQueries.feedPostsWoOptions());

console.log(feedPosts.value);
console.log(feedPostsWoOptions.value);
</script>

<template>
  <div>
    <h1>Hello World</h1>
  </div>
</template>
