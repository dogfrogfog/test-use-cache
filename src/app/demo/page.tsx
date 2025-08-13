import { getDynamicData } from '@/lib/dynamic';
import { getDataWithCookies } from '@/lib/wrapper';
import { CacheInvalidateButton } from '@/components/CacheInvalidateButton';

export default async function DemoPage() {
  // Request 1: Always dynamic
  const dynamicData = await getDynamicData();
  
  // Request 2: Dynamic wrapper that calls cached function
  const cachedData = await getDataWithCookies();

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Next.js &quot;use cache&quot; Directive Demo</h1>
      
      <div className="space-y-6">
        <CacheInvalidateButton />
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Dynamic Request */}
          <div className="border rounded-lg p-6 bg-blue-50">
            <h2 className="text-xl font-semibold mb-4 text-blue-800">
              Request 1: Always Dynamic
            </h2>
            <div className="space-y-2 text-sm">
              <p><strong>Message:</strong> {dynamicData.message}</p>
              <p><strong>Timestamp:</strong> {dynamicData.timestamp}</p>
              <p><strong>Formatted:</strong> {dynamicData.formatted}</p>
            </div>
            <p className="mt-4 text-xs text-gray-600 italic">
              This data is never cached and changes on every request.
            </p>
          </div>

          {/* Cached Request */}
          <div className="border rounded-lg p-6 bg-green-50">
            <h2 className="text-xl font-semibold mb-4 text-green-800">
              Request 2: Cached Despite Dynamic Context
            </h2>
            <div className="space-y-2 text-sm">
              <p><strong>Post Title:</strong> {cachedData.title}</p>
              <p><strong>Post ID:</strong> {cachedData.id}</p>
              <p><strong>Fetched At:</strong> {cachedData.fetchedAt}</p>
              <p><strong>Has Cookies:</strong> {cachedData.dynamicInfo.hasCookies.toString()}</p>
              <p><strong>Executed At:</strong> {cachedData.dynamicInfo.executedAt}</p>
            </div>
            <p className="mt-4 text-xs text-gray-600 italic">
              {cachedData.cacheInfo}
            </p>
            <p className="mt-2 text-xs text-gray-600 italic">
              {cachedData.note}
            </p>
          </div>
        </div>

        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">How to Test:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>Refresh this page multiple times - notice Request 1 always changes, Request 2 stays the same</li>
            <li>Click &quot;Invalidate Cache&quot; button to clear the cached data</li>
            <li>After cache invalidation, refresh the page to see fresh data in Request 2</li>
            <li>The &quot;Fetched At&quot; timestamp in Request 2 will update only after cache invalidation</li>
          </ol>
        </div>

        <div className="border rounded-lg p-6 bg-purple-50">
          <h3 className="text-lg font-semibold mb-4">Technical Details:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>Request 1:</strong> Uses Date.now() - always dynamic, no caching</li>
            <li><strong>Request 2:</strong> Wrapper function reads cookies (dynamic) but calls cached function</li>
            <li><strong>Cache Function:</strong> Uses &apos;use cache&apos; directive with cache tag &apos;api-data&apos;</li>
            <li><strong>Cache Invalidation:</strong> Uses revalidateTag() to clear specific cache</li>
            <li><strong>Data Source:</strong> JSONPlaceholder API for realistic external data</li>
          </ul>
        </div>
      </div>
    </div>
  );
}