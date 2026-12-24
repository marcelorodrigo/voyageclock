<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('planPage.title'),
  description: () => t('planPage.description'),
})

const plan = usePlannerState()

async function showPlan(result: NonNullable<typeof plan.value>): Promise<void> {
  plan.value = result
  await navigateTo(localePath('/plan/result'))
}
</script>

<template>
  <div class="page-shell py-12 pb-8 max-[560px]:pt-10">
    <section class="mx-auto mb-10 max-w-[660px] text-center">
      <p class="m-0 text-[.72rem] font-extrabold tracking-[.16em] text-dawn">{{ $t('planPage.eyebrow') }}</p>
      <h1 class="my-4 mb-4 font-display text-[clamp(2.2rem,5.5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-.05em]">
        {{ $t('planPage.heading') }}
      </h1>
      <p class="m-0 text-[1.03rem] leading-[1.65] text-paper/60">{{ $t('planPage.intro') }}</p>
    </section>

    <section class="mx-auto max-w-[52rem] rounded-[1.75rem] border border-night-line bg-night-soft/70 p-[clamp(1.2rem,4vw,2.2rem)] shadow-[0_30px_80px_-40px_#000] backdrop-blur" aria-labelledby="trip-details-heading">
      <div class="mb-[1.7rem] flex items-start gap-[.9rem]">
        <span class="grid size-8 flex-none place-items-center rounded-[.65rem] border border-night-line bg-night text-[.75rem] font-extrabold text-dawn">01</span>
        <div>
          <h2 id="trip-details-heading" class="m-0 font-display text-[1.3rem] font-extrabold tracking-[-.03em] max-[560px]:text-[1.1rem]">{{ $t('planPage.detailsHeading') }}</h2>
          <p class="mt-[.4rem] mb-0 text-[.88rem] leading-[1.55] text-paper/50">{{ $t('planPage.localTimes') }}</p>
        </div>
      </div>
      <TripPlannerForm @planned="showPlan" />
    </section>

    <aside class="mx-auto mt-8 grid max-w-[52rem] grid-cols-[1.5rem_1fr] gap-x-[.8rem] gap-y-[.4rem] rounded-[1.25rem] border border-night-line bg-night-soft/50 p-[1.3rem] text-paper/70 backdrop-blur">
      <span class="row-span-2 text-[1.3rem] text-dawn" aria-hidden="true">✳</span>
      <p class="m-0 text-[.9rem] leading-[1.6]"><strong class="text-paper">{{ $t('planPage.lightTitle') }}</strong> {{ $t('planPage.lightDescription') }}</p>
      <NuxtLinkLocale class="col-start-2 text-[.86rem] font-[750] text-dawn! no-underline hover:text-paper!" to="/science">{{ $t('planPage.scienceLink') }} →</NuxtLinkLocale>
    </aside>
  </div>
</template>
