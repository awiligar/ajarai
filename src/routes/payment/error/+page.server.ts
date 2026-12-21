import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const orderId = url.searchParams.get('order_id') ?? ''
  const statusCode = url.searchParams.get('status_code') ?? ''
  const transactionStatus = url.searchParams.get('transaction_status') ?? ''
  return { orderId, statusCode, transactionStatus }
}