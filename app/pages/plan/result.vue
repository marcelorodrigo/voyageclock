<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const plan = usePlannerState()

definePageMeta({ sitemap: false })

useSeoMeta({
  title: () => t('resultPage.title'),
  description: () => t('resultPage.description'),
})

onMounted(async () => {
  if (!plan.value) {
    await navigateTo(localePath('/plan'), { replace: true })
  }
})
</script>

<template>
  <div v-if="plan" class="page-shell py-12 pb-8 max-[560px]:pt-10">
    <section class="mx-auto mb-8 max-w-[660px] text-center">
      <p class="m-0 text-[.72rem] font-extrabold tracking-[.16em] text-dawn">{{ $t('resultPage.eyebrow') }}</p>
      <h1 class="my-4 mb-4 font-display text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-.05em]">
        {{ $t('resultPage.heading') }}
      </h1>
      <p class="m-0 text-[1.03rem] leading-[1.65] text-paper/60">{{ $t('resultPage.intro') }}</p>
    </section>
    <div class="mx-auto max-w-[54rem]">
      <NuxtLinkLocale class="inline-flex min-h-11 items-center rounded-full border border-night-line px-4 py-2 text-[.9rem] font-[650] text-paper! no-underline hover:border-dawn hover:text-dawn!" to="/plan">{{ $t('resultPage.planAnother') }} <span class="ml-2" aria-hidden="true">↗</span></NuxtLinkLocale>
      <PlanTimeline :plan="plan" />
    </div>
  </div>
</template>
