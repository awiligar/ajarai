import { PRIVATE_API } from '$app/env/private'
import { error } from '@sveltejs/kit'

export const getEnvVar = (data: string) => {
  try {
    JSON.parse(data)
  } catch (e) {
    return data
  }
  return JSON.parse(data)
}

export const findAllByKey = (obj: Record<string, any>, keyToFind: string): any[] => {
  return Object.entries(obj).reduce((acc: any[], [key, value]) => {
    if (key === keyToFind) {
      return acc.concat(value);
    } else if (typeof value === 'object' && value !== null) {
      return acc.concat(findAllByKey(value, keyToFind))
    }
    return acc
  }, [])
}

const publicEnv = getEnvVar(PRIVATE_API),
  base = publicEnv.base,
  version = publicEnv.version

interface SendOptions {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  data?: unknown
  token?: string
}

async function send({ method, path, data, token }: SendOptions): Promise<any> {
  const opts: RequestInit = { method, headers: {} }

  if (data) {
    (opts.headers as Record<string, string>)['Content-Type'] = 'application/json'
    opts.body = JSON.stringify(data)
  }

  if (token) {
    (opts.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${base}${version}${path}`, opts)
  const text = await res.text()

  if (res.ok) {
    return text ? JSON.parse(text) : {}
  }

  const errorMessage = text
    ? (findAllByKey(JSON.parse(text), 'cause')[0] || findAllByKey(JSON.parse(text), 'message')[0])
    : ''
  throw error(res.status, errorMessage)
}

export function get(path: string, token?: string): Promise<any> {
  return send({ method: 'GET', path, token })
}

export function del(path: string, token?: string): Promise<any> {
  return send({ method: 'DELETE', path, token })
}

export function post(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'POST', path, data, token })
}

export function patch(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'PATCH', path, data, token })
}

export function put(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'PUT', path, data, token })
}

// Paths
const magicLink = publicEnv.magicLink,
  verify = publicEnv.verify,
  me = publicEnv.me,
  logout = publicEnv.logout,
  jobs = publicEnv.jobs,
  plans = publicEnv.plans,
  plus = publicEnv.plus,
  platforms = publicEnv.platforms,
  articles = publicEnv.articles,
  academy = publicEnv.academy,
  aiVibeChecks = publicEnv.aiVibeChecks

export type ApiResponse<T> = App.ApiSuccess<T> | App.ApiError

export const requestMagicLink = async (email: string): Promise<{ error: string | null; message: string | null }> => {
  const data = { email }
  const res = await post(magicLink, data)
  return res
}

export const getVerify = async (token: string): Promise<ApiResponse<App.Session>> => {
  const data = { token, response_mode: "bearer" }
  const res = await post(verify, data)
  return res
}

export const getMe = async (token: string): Promise<ApiResponse<App.User>> => {
  const res = await get(me, token)
  return res
}

export const logOut = async (session: string) => {
  const res = await post(logout, {}, session)
  return res
}

export const getPlans = async (): Promise<ApiResponse<App.Plan[]>> => {
  const res = await get(plans)
  return res
}

export const checkout = async (planCode: string, token: string): Promise<ApiResponse<App.Checkout>> => {
  const data = { plan_code: planCode }
  const res = await post(`${plus}/checkout`, data, token)
  return res
}

export const order = async (orderId: string, token: string): Promise<ApiResponse<App.Order>> => {
  const res = await get(`${plus}/orders/${orderId}`, token)
  return res
}

export const getMembership = async (token: string): Promise<ApiResponse<App.Membership>> => {
  const res = await get(`${plus}/membership`, token)
  return res
}

export const getJobs = async (): Promise<ApiResponse<App.Job[]>> => {
  const res = await get(jobs)
  return res
}

export const getJob = async (slug: string): Promise<ApiResponse<App.Job>> => {
  const res = await get(`${jobs}/${slug}`)
  return res
}

export const getPlatforms = async (): Promise<ApiResponse<App.Platform[]>> => {
  const res = await get(platforms)
  return res
}

export const getPlatform = async (slug: string): Promise<ApiResponse<App.Platform>> => {
  const res = await get(`${platforms}/${slug}`)
  return res
}

export const getArticles = async (token?: string | undefined): Promise<ApiResponse<App.Article[]>> => {
  const res = await get(articles, token)
  return res
}

export const getArticlesBySlug = async (slug: string, token?: string | undefined): Promise<ApiResponse<App.Article>> => {
  const res = await get(`${articles}/${slug}`, token)
  return res
}

export const getAcademyArticles = async (token?: string | undefined): Promise<ApiResponse<App.AcademyArticle[]>> => {
  const res = await get(academy, token)
  return res
}

export const getAcademyArticlesBySlug = async (slug: string, token?: string | undefined): Promise<ApiResponse<App.AcademyArticle>> => {
  const res = await get(`${academy}/${slug}`, token)
  return res
}

export const resolveAiVibeCheck = async (locale: 'id-ID' | 'en-US', selection: 'random' | 'least_voted' | 'mixed'): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await get(`${aiVibeChecks}/resolve?locale=${locale}&selection=${selection}`)
  return res
}

export const getAiVibeCheck = async (id: string, locale: 'id-ID' | 'en-US'): Promise<ApiResponse<App.ResolvedAiVibeCheck>> => {
  const res = await get(`${aiVibeChecks}/${id}?locale=${locale}`)
  return res
}

export const vote = async (vote: App.Vote): Promise<ApiResponse<App.Results>> => {
  const { id, ...data } = vote
  const res = await post(`${aiVibeChecks}/${id}/votes`, data)
  return res
}