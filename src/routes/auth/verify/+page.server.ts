import { getVerify } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url, cookies }) => {
  const token = url.searchParams.get('token') ?? ''
  let sessionToken = ''
  let error = ''
  let message = ''
  if (!!token) {
    const res = await getVerify(token)
    if (res.error) error = res.error
    if (res.message) message = res.message
    if (!!res.data) sessionToken = res.data.session_token
    cookies.set('session', sessionToken)
  }
  return { error, message, token: sessionToken }
}