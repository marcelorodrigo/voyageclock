<script setup lang="ts">
defineProps<{
  language: string
}>()

defineEmits<{
  accept: []
  dismiss: []
}>()
</script>

<template>
  <aside class="page-shell mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-night-line bg-night-soft px-4 py-3 text-[.9rem] text-paper" aria-labelledby="language-suggestion-message">
    <p id="language-suggestion-message" class="m-0">{{ $t('app.languageSuggestion', { language }) }}</p>
    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="min-h-10 rounded-lg bg-dawn px-4 py-2 font-[650] text-night hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dawn"
        @click="$emit('accept')"
      >
        {{ $t('app.switchToLanguage', { language }) }}
      </button>
      <button
        type="button"
        class="min-h-10 rounded-lg px-3 py-2 font-[650] text-paper underline decoration-night-line underline-offset-4 hover:text-dawn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dawn"
        @click="$emit('dismiss')"
      >
        {{ $t('app.dismissLanguageSuggestion') }}
      </button>
    </div>
  </aside>
</template>
