import type { ApiResponse } from "#lib"

export const fetcher = async (path: string, data: any, method = "POST") => {
  const headers = { "Content-Type": "application/json" }
  const formattedData: any = { method, headers }

  if (method !== "GET" && method !== "HEAD" && data) {
    formattedData.body = JSON.stringify(data)
  }

  const result = await fetch(`/api/${path}`, formattedData)

  return await result.json()
}

export const fetchMagicLink = async (request: any) => {
  return await fetcher('auth/magic-link', request)
}

export const fetchMe = async () => {
  return await fetcher('auth/me', {}, 'GET')
}

export const fetchResolveAiVibeCheck = async (request: any): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await fetcher('resolve-ai-vibe-check', request)
  return res as ApiResponse<App.ResolvedAiVibeCheck>
}

export const fetchAiVibeCheck = async (request: any): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await fetcher('get-ai-vibe-check', request)
  return res as ApiResponse<App.ResolvedAiVibeCheck>
}

export const fetchVote = async (request: any): Promise<ApiResponse<App.VoteResponse>> => {
  const res = await fetcher('vote', request)
  return res as ApiResponse<App.VoteResponse>
}