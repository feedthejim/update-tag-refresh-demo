'use server'

import { updateTag } from 'next/cache'

export async function revalidateDataAction() {
  await new Promise(resolve => setTimeout(resolve, 1500))
  updateTag('cached-data')
}

export async function getUncachedData() {
  await new Promise(resolve => setTimeout(resolve, 500))
  return {
    message: 'Uncached data',
    timestamp: new Date().toISOString(),
    random: Math.random()
  }
}

export async function refreshPageAction() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  const { refresh } = await import('next/cache')
  refresh()
}