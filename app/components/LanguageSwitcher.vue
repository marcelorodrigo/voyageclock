<script setup lang="ts">
import { preferredLocaleStorageKey } from '~/utils/languagePreference'

const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
type I18nLocale = Parameters<typeof switchLocalePath>[0]

function changeLocale(targetLocale: string) {
  try {
    window.localStorage.setItem(preferredLocaleStorageKey, targetLocale)
  }
  catch {
    // The language switch still works when browser storage is unavailable.
  }

  return navigateTo(switchLocalePath(targetLocale as I18nLocale))
}
</script>

<template>
  <label class="flex items-center gap-2 text-[.85rem] font-[650] text-paper">
    <span>{{ $t('app.language') }}</span>
    <select
      class="min-h-10 rounded-lg border border-night-line bg-night-soft px-2 py-1 font-[inherit] text-paper"
      :value="locale"
      :aria-label="$t('app.language')"
      @change="changeLocale(($event.target as HTMLSelectElement).value)"
    >
      <option v-for="item in locales" :key="item.code" :value="item.code">{{ item.name }}</option>
    </select>
  </label>
</template>
