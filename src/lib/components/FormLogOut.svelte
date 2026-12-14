<script lang="ts">
  import { enhance } from '$app/forms'
</script>

<form
  class="flex"
  action="/api/auth/logout"
  method="POST"
  use:enhance={() =>
    async ({ update }) => {
      await update({ navigate: false })
    }}
>
  <button class="flex-1 cursor-pointer text-start" type="submit">
    <span class="text-error">Log out</span>
  </button>
</form>
