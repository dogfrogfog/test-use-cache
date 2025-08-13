import { unstable_cache } from 'next/cache';

async function fetchPostData() {
  // This function will be cached despite being called from a dynamic context
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  const post = await response.json();
  
  return {
    ...post,
    fetchedAt: new Date().toISOString(),
    cacheInfo: "This data is cached using unstable_cache from Next.js"
  };
}

export const getCachedData = unstable_cache(
  fetchPostData,
  ['api-data'], // Cache key
  {
    tags: ['api-data'], // Cache tags for invalidation
    revalidate: 3600 // Revalidate every hour (3600 seconds)
  }
);