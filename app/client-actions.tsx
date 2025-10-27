'use client'

import { useOptimistic, useTransition } from 'react'
import { revalidateDataAction, refreshPageAction } from './actions'

interface OptimisticState {
  isUpdatingCache: boolean
  isRefreshing: boolean
}

export function ActionButtons() {
  const [isPending, startTransition] = useTransition()
  const [optimisticState, setOptimisticState] = useOptimistic<OptimisticState, 'cache' | 'refresh'>(
    { isUpdatingCache: false, isRefreshing: false },
    (state, action) => {
      switch (action) {
        case 'cache':
          return { ...state, isUpdatingCache: true }
        case 'refresh':
          return { ...state, isRefreshing: true }
        default:
          return state
      }
    }
  )

  const handleCacheUpdate = () => {
    startTransition(async () => {
      setOptimisticState('cache')
      await revalidateDataAction()
    })
  }

  const handleRefresh = () => {
    startTransition(async () => {
      setOptimisticState('refresh')
      await refreshPageAction()
    })
  }

  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={handleCacheUpdate}
        disabled={isPending}
        className={`px-6 py-3 text-white rounded-lg transition-colors ${
          optimisticState.isUpdatingCache || isPending
            ? 'bg-blue-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {optimisticState.isUpdatingCache ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Updating Cache...
          </span>
        ) : (
          'Update Cached Data (updateTag)'
        )}
      </button>

      <button
        onClick={handleRefresh}
        disabled={isPending}
        className={`px-6 py-3 text-white rounded-lg transition-colors ${
          optimisticState.isRefreshing || isPending
            ? 'bg-green-400 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700'
        }`}
      >
        {optimisticState.isRefreshing ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Refreshing...
          </span>
        ) : (
          'Refresh Page (refresh)'
        )}
      </button>
    </div>
  )
}