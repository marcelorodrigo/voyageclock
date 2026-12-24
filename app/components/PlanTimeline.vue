<script setup lang="ts">
import type { AdaptationPlan } from '~/types/travel'

defineProps<{ plan: AdaptationPlan }>()
const { t } = useI18n()

function message(descriptor: { key: string, params?: Record<string, unknown> }): string {
  const params = Object.fromEntries(Object.entries(descriptor.params ?? {}).map(([key, value]) => [
    key,
    value && typeof value === 'object' && 'key' in value
      ? message(value as { key: string, params?: Record<string, unknown> })
      : value,
  ]))
  return t(descriptor.key, params)
}
</script>

<template>
  <section class="mt-10" aria-labelledby="plan-heading" aria-live="polite">
    <div class="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="m-0 text-[.72rem] font-extrabold tracking-[.16em] text-dawn">{{ $t('timeline.eyebrow') }}</p>
        <h2 id="plan-heading" class="mt-[.45rem] mb-0 font-display text-[clamp(1.5rem,4vw,2.2rem)] font-extrabold tracking-[-.04em]">{{ $t('timeline.heading') }}</h2>
      </div>
      <span class="flex-none rounded-full border border-night-line bg-night-soft px-[.9rem] py-[.55rem] text-[.8rem] font-bold text-dawn">{{ plan.direction === 'uncertain' ? $t('timeline.largeShift') : $t('timeline.timeDifference', { hours: Math.abs(plan.offsetChangeHours) }) }}</span>
    </div>

    <div v-if="plan.limitations.length" class="my-4 mb-6 rounded-xl border-l-[3px] border-dawn bg-dawn/10 p-4 px-5 text-[.9rem] text-paper/80" role="note">
      <strong class="text-paper">{{ $t('timeline.noteTitle') }}</strong>
      <ul class="mt-2 mb-0 pl-5"><li v-for="limitation in plan.limitations" :key="limitation.key">{{ message(limitation) }}</li></ul>
    </div>

    <ol class="m-0 grid list-none gap-4 p-0">
      <PlanDayCard v-for="day in plan.days" :key="`${day.stage}-${day.date}`" :day="day" />
    </ol>
    <p class="mt-6 text-[.85rem] leading-[1.55] text-paper/45">{{ $t('timeline.wellness') }}</p>
  </section>
</template>
