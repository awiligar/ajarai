import { goto } from "$app/navigation"
import { fetchMe } from "#lib/fetchers/index.ts"
import { addToast, shared } from "#lib/shared.svelte.ts"

export class VerifyPageState {
  onToken = async (token: string | null) => {
    if (!!token) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const res = await fetchMe()
      shared.user = res.data! as App.User
      goto('/')
    }
  }

  onVerify = async (token: string | null, error: string | null, message: string | null) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (!!error) {
      addToast({ message: error })
    } else {
      addToast({ message: message! })
    }
    await this.onToken(token)
  }
}