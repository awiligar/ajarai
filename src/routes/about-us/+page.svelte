<script lang="ts">
  import PlayingCard from '#lib/components/PlayingCard.svelte'
</script>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content">
      <div class="max-w-md">
        <div class="grid grid-cols-2 gap-2">
          <PlayingCard />
          <PlayingCard />
          <PlayingCard />
          <PlayingCard />
        </div>
      </div>
    </div>
  </section>
</main>
