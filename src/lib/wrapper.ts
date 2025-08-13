import { cookies } from 'next/headers';
import { getCachedData } from './cached';

export async function getDataWithCookies() {
  // This makes the function dynamic by reading cookies
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session');
  
  // Even though we read cookies (making this dynamic), 
  // the cached function will still be cached
  const cachedResult = await getCachedData();
  
  return {
    ...cachedResult,
    dynamicInfo: {
      hasCookies: !!sessionCookie,
      cookieValue: sessionCookie?.value || 'No session cookie',
      executedAt: new Date().toISOString(),
    },
    note: "This function reads cookies (dynamic) but calls a cached function internally"
  };
}