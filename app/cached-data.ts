import { cacheTag } from 'next/cache'

export async function getCachedData() {
  'use cache'
  cacheTag('cached-data')
  
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  return {
    message: 'Cached data',
    timestamp: new Date().toISOString(),
    random: Math.random()
  }
}