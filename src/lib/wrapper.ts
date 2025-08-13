import { unstable_cache } from "next/cache";
import { cookies } from "next/headers";

export async function getDataWithCookies() {
  // This makes the function dynamic by reading cookies
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");

  // Even though we read cookies (making this dynamic),
  // the cached function will still be cached
  return getCachedData(sessionCookie?.value || "");
}

async function fetchPostData(sessionCookie: string) {
  // This function will be cached despite being called from a dynamic context
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const post = await response.json();

  const result = {
    ...post,
    sessionCookie,
    note: "This function reads cookies (dynamic) but calls a cached function internally",
  };

  return {
    ...result,
    dynamicInfo: {
      hasCookies: !!sessionCookie,
      cookieValue: sessionCookie || "No session cookie",
      executedAt: new Date().toISOString(),
    },
    note: "This function reads cookies (dynamic) but calls a cached function internally",
  };
}

export const getCachedData = unstable_cache(
  (sessionCookie: string) => fetchPostData(sessionCookie),
  ["api-data"], // Cache key
  {
    tags: ["api-data"], // Cache tags for invalidation
    revalidate: 3600, // Revalidate every hour (3600 seconds)
  }
);
