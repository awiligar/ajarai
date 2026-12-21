import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const orderId = url.searchParams.get('order_id') ?? ''
  const statusCode = url.searchParams.get('status_code') ?? ''
  const transactionStatus = url.searchParams.get('transaction_status') ?? ''
  const action = url.searchParams.get('action') ?? ''
  return { orderId, statusCode, transactionStatus, action }
}
// https://ajarai.my.id/payment/finish?order_id=213d141a-f42c-40aa-835b-0719cd0fd872&status_code=200&transaction_status=settlement
// https://ajarai.my.id/payment/finish?order_id=213d141a-f42c-40aa-835b-0719cd0fd872&status_code=201&transaction_status=pending&action=back