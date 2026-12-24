<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('science.title'),
  description: () => t('science.description'),
})
</script>

<template>
  <article class="relative isolate overflow-hidden pb-8">
    <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_60%_at_50%_0%,#1d4a3a66_0%,transparent_70%)]" aria-hidden="true" />
    <div class="page-shell py-12 pb-4 max-[560px]:pt-10">
      <header class="mx-auto mb-12 max-w-[46rem]">
        <p class="m-0 text-[.72rem] font-extrabold tracking-[.18em] text-dawn">{{ $t('science.eyebrow') }}</p>
        <h1 class="my-5 mb-5 max-w-[18ch] whitespace-pre-line font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.02] font-extrabold tracking-[-.05em]">
          <span class="bg-linear-to-b from-paper to-paper/45 bg-clip-text text-transparent">{{ $t('science.headline') }}</span> <em class="not-italic bg-linear-to-r from-dawn via-[#f8e2b8] to-dawn bg-clip-text text-transparent">{{ $t('science.headlineEmphasis') }}</em>
        </h1>
        <p class="m-0 max-w-[40rem] text-[1.1rem] leading-[1.7] text-paper/60">{{ $t('science.intro') }}</p>
      </header>

      <div class="mx-auto max-w-[46rem]">
        <ScienceSection icon="☀" :title="$t('science.lightTitle')" tone="gold">
          <p class="mt-0 text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.lightOne') }}</p>
          <p class="text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.lightTwo') }}</p>
        </ScienceSection>
        <ScienceSection icon="☾" :title="$t('science.sleepTitle')" tone="blue">
          <p class="mt-0 text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.sleepOne') }}</p>
          <p class="text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.sleepTwo') }}</p>
        </ScienceSection>
        <ScienceSection icon="☕" :title="$t('science.caffeineTitle')" tone="brown">
          <p class="mt-0 text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.caffeineOne') }}</p>
          <p class="text-[.98rem] leading-[1.75] text-paper/70">{{ $t('science.caffeineTwo') }}</p>
        </ScienceSection>

        <aside class="my-10 rounded-[1.4rem] border border-night-line bg-night-soft/60 p-6 backdrop-blur">
          <h2 class="mt-0 mb-3 font-display text-[1.28rem] font-extrabold tracking-[-.03em]">{{ $t('science.limitationsTitle') }}</h2>
          <ul class="pl-5 leading-[1.8] text-paper/65">
            <li>{{ $t('science.limitationOne') }}</li>
            <li>{{ $t('science.limitationTwo') }}</li>
            <li>{{ $t('science.limitationThree') }}</li>
            <li>{{ $t('science.limitationFour') }}</li>
          </ul>
        </aside>

        <ScienceSection icon="↗" :title="$t('science.sourcesTitle')" tone="gold">
          <ul class="mb-0 pl-5 leading-[1.8] text-paper/65">
            <li class="[&+li]:mt-[.45rem]"><a class="text-dawn! underline-offset-[3px] hover:text-paper!" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2082105/" target="_blank" rel="noreferrer">{{ $t('science.sourceAasm') }}</a></li>
            <li class="[&+li]:mt-[.45rem]"><a class="text-dawn! underline-offset-[3px] hover:text-paper!" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1262683/" target="_blank" rel="noreferrer">{{ $t('science.sourceBurgess') }}</a></li>
            <li class="[&+li]:mt-[.45rem]"><a class="text-dawn! underline-offset-[3px] hover:text-paper!" href="https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits" target="_blank" rel="noreferrer">{{ $t('science.sourceNhlbi') }}</a></li>
            <li class="[&+li]:mt-[.45rem]"><a class="text-dawn! underline-offset-[3px] hover:text-paper!" href="https://www.nhs.uk/conditions/jet-lag/" target="_blank" rel="noreferrer">{{ $t('science.sourceNhs') }}</a></li>
          </ul>
        </ScienceSection>

        <div class="mt-12 flex justify-center">
          <NuxtLinkLocale class="inline-flex min-h-[3.4rem] items-center justify-center gap-3 rounded-full bg-dawn px-8 font-bold text-night! no-underline transition-opacity hover:opacity-90" to="/plan">{{ $t('science.planCta') }} <span aria-hidden="true">→</span></NuxtLinkLocale>
        </div>
      </div>
    </div>
  </article>
</template>
