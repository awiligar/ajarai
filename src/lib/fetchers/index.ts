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
