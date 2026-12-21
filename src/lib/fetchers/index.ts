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

export const fetchMagicLink = async (request: any): Promise<{ error: string | null; message: string | null }> => {
  const res = await fetcher('auth/magic-link', request)
  return res as { error: string | null; message: string | null }
}

export const fetchLogOut = async () => {
  return await fetcher('auth/logout', {})
}

export const fetchMe = async (): Promise<ApiResponse<App.User>> => {
  const res = await fetcher('auth/me', {}, 'GET')
  return res as ApiResponse<App.User>
}

export const fetchPlans = async (): Promise<ApiResponse<App.Plan[]>> => {
  const res = await fetcher('plans', {}, 'GET')
  return res as ApiResponse<App.Plan[]>
}

export const fetchCheckout = async (request: any): Promise<ApiResponse<App.Checkout>> => {
  const res = await fetcher('checkout', request)
  return res as ApiResponse<App.Checkout>
}

export const fetchOrder = async (request: any): Promise<ApiResponse<App.Order>> => {
  const res = await fetcher('order', request)
  return res as ApiResponse<App.Order>
}

export const fetchMembership = async (): Promise<ApiResponse<App.Membership>> => {
  const res = await fetcher('membership', {}, 'GET')
  return res as ApiResponse<App.Membership>
}

export const fetchResolveAiVibeCheck = async (request: any): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await fetcher('resolve-ai-vibe-check', request)
  return res as ApiResponse<App.ResolvedAiVibeCheck>
}

export const fetchAiVibeCheck = async (request: any): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await fetcher('get-ai-vibe-check', request)
  return res as ApiResponse<App.ResolvedAiVibeCheck>
}

export const fetchVote = async (request: any): Promise<ApiResponse<App.Results>> => {
  const res = await fetcher('vote', request)
  return res as ApiResponse<App.Results>
}