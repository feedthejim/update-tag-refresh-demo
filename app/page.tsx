import { Suspense } from "react";
import { getCachedData } from "./cached-data";
import { getUncachedData } from "./actions";
import { ActionButtons } from "./client-actions";

async function CachedDataComponent() {
  const data = await getCachedData();
  
  return (
    <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
      <h3 className="text-lg font-semibold mb-2">Cached Data (updateTag)</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
        This data is cached and will only update when updateTag is called.
      </p>
      <div className="bg-white dark:bg-gray-800 p-2 rounded text-sm">
        <p>Message: {data.message}</p>
        <p>Timestamp: {data.timestamp}</p>
        <p>Random: {data.random}</p>
      </div>
    </div>
  );
}

async function UncachedDataComponent() {
  const data = await getUncachedData();
  
  return (
    <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-900/20">
      <h3 className="text-lg font-semibold mb-2">Uncached Data (refresh)</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
        This data is fetched fresh on each render.
      </p>
      <div className="bg-white dark:bg-gray-800 p-2 rounded text-sm">
        <p>Message: {data.message}</p>
        <p>Timestamp: {data.timestamp}</p>
        <p>Random: {data.random}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Next.js 16 Cache Revalidation Demo
        </h1>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Suspense fallback={<div className="p-4 border rounded-lg animate-pulse bg-gray-200 dark:bg-gray-700">Loading cached data...</div>}>
            <CachedDataComponent />
          </Suspense>
          
          <Suspense fallback={<div className="p-4 border rounded-lg animate-pulse bg-gray-200 dark:bg-gray-700">Loading uncached data...</div>}>
            <UncachedDataComponent />
          </Suspense>
        </div>
        
        <ActionButtons />
        
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>• The blue section shows cached data that only updates when "Update Cached Data" is clicked (updateTag)</p>
          <p>• The green section shows uncached data that updates on every page load</p>
          <p>• "Refresh Page" uses the refresh() method to refresh uncached data</p>
          <p>• Buttons show optimistic pending states with useOptimistic hook</p>
        </div>
      </div>
    </div>
  );
}
