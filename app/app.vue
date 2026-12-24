<script setup lang="ts">
const localeHead = useLocaleHead({
  seo: { canonicalQueries: [] },
})
const {
  isReady: isLanguagePreferenceReady,
  suggestedLocale,
  suggestedLocaleName,
  selectLocale,
  dismissSuggestion,
} = useLanguagePreference()

useHead({
  bodyAttrs: {
    class: 'm-0 min-w-[320px] bg-night font-sans text-paper [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility]',
  },
  htmlAttrs: {
    lang: () => localeHead.value.htmlAttrs.lang,
  },
  link: () => [
    ...localeHead.value.link,
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  ],
  meta: () => localeHead.value.meta,
})
</script>

<template>
  <div class="site-shell box-border min-h-screen [&_*]:box-border [&_button]:font-[inherit] [&_input]:font-[inherit] [&_select]:font-[inherit]">
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <LanguageSuggestion
      v-if="isLanguagePreferenceReady && suggestedLocale && suggestedLocaleName"
      :language="suggestedLocaleName"
      @accept="selectLocale(suggestedLocale)"
      @dismiss="dismissSuggestion"
    />
    <main><NuxtPage /></main>
    <footer class="page-shell flex items-center justify-between border-t border-night-line py-6 pb-8 text-[.85rem] text-paper/45 max-[560px]:items-start max-[560px]:flex-col max-[560px]:gap-[.7rem]">
      <NuxtLinkLocale class="inline-flex items-center text-paper no-underline hover:text-dawn" to="/"><SiteLogo /></NuxtLinkLocale>
      <span>{{ $t('app.tagline') }}</span>
    </footer>
  </div>
</template>
