<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('home.title'),
  description: () => t('home.description'),
})

const features = computed(() => [
  { index: '01', icon: '☀', title: t('home.lightTitle'), description: t('home.lightDescription') },
  { index: '02', icon: '☾', title: t('home.sleepTitle'), description: t('home.sleepDescription') },
  { index: '03', icon: '▤', title: t('home.tripTitle'), description: t('home.tripDescription') },
])

// The flight arc is scrubbed by page scroll: down moves the indicator home -> next chapter, up reverses.
const arc = ref<SVGPathElement | null>(null)
const arcLength = ref(0)
const progress = ref(0)
let frame = 0

function measure() {
  frame = 0
  const span = Math.max(window.innerHeight, 1)
  progress.value = Math.min(1, Math.max(0, window.scrollY / span))
}

function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(measure)
}

onMounted(() => {
  // jsdom (tests) has no SVG path geometry.
  arcLength.value = typeof arc.value?.getTotalLength === 'function' ? arc.value.getTotalLength() : 0
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})

const indicator = computed(() => {
  const point = arc.value && arcLength.value && typeof arc.value.getPointAtLength === 'function'
    ? arc.value.getPointAtLength(arcLength.value * progress.value)
    : { x: 16, y: 118 }
  return { x: point.x, y: point.y }
})
const drawn = computed(() => arcLength.value * progress.value)
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative isolate">
      <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div class="aurora aurora-one" />
        <div class="aurora aurora-two" />
        <div class="aurora aurora-three" />
        <div class="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,transparent_20%,#0d1c17_85%)]" />
      </div>

      <div class="page-shell relative flex flex-col items-center py-20 text-center md:py-28">
        <p class="m-0 text-[.7rem] font-extrabold tracking-[.2em] text-dawn">{{ $t('home.eyebrow') }}</p>
        <h1 class="mt-7 mb-6 max-w-[19ch] font-display text-[clamp(2.9rem,8.5vw,6.6rem)] leading-[.94] font-extrabold tracking-[-.065em]">
          <span class="bg-linear-to-b from-paper via-paper to-paper/45 bg-clip-text text-transparent">{{ $t('home.headlineFirst') }}</span> <span class="text-paper/35">{{ $t('home.headlineSecond') }}</span> <em class="not-italic bg-linear-to-r from-dawn via-[#f8e2b8] to-dawn bg-clip-text text-transparent">{{ $t('home.headlineEmphasis') }}</em>
        </h1>
        <p class="m-0 max-w-[34rem] text-[1.08rem] leading-[1.7] text-paper/60">{{ $t('home.intro') }}</p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLinkLocale class="inline-flex min-h-[3.4rem] items-center justify-center gap-3 rounded-full bg-paper px-8 font-bold text-night no-underline transition-colors hover:bg-dawn" to="/plan">{{ $t('home.startPlanning') }} <span aria-hidden="true">→</span></NuxtLinkLocale>
          <NuxtLinkLocale class="inline-flex min-h-[3.4rem] items-center gap-2 rounded-full border border-paper/20 px-6 font-bold text-paper no-underline transition-colors hover:border-dawn hover:text-dawn" to="/science">{{ $t('home.exploreScience') }} <span aria-hidden="true">↗</span></NuxtLinkLocale>
        </div>

        <div class="mt-16 w-full max-w-[44rem]">
          <div class="flex items-center justify-between text-[.66rem] font-extrabold tracking-[.2em] text-paper/45">
            <span>{{ $t('home.homeTime') }}</span>
            <span>{{ $t('home.nextChapter') }}</span>
          </div>
          <svg class="mt-2 w-full" viewBox="0 0 700 130" aria-hidden="true">
            <defs>
              <linearGradient id="flight-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stop-color="#f2c98a" />
                <stop offset=".55" stop-color="#f8e2b8" />
                <stop offset="1" stop-color="#5a72a8" />
              </linearGradient>
            </defs>
            <path d="M 16 118 Q 350 -22 684 118" fill="none" stroke="#244035" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 10" />
            <path
              ref="arc"
              d="M 16 118 Q 350 -22 684 118"
              fill="none"
              stroke="url(#flight-gradient)"
              stroke-width="2.5"
              stroke-linecap="round"
              :stroke-dasharray="`${drawn} ${arcLength || 1}`"
            />
            <circle cx="16" cy="118" r="4" fill="#f2c98a" />
            <circle cx="684" cy="118" r="4" fill="#5a72a8" />
            <g :transform="`translate(${indicator.x} ${indicator.y})`">
              <circle r="11" fill="#f2c98a" opacity=".22" />
              <circle r="5.5" fill="#f2c98a" />
            </g>
          </svg>
          <p class="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[.8rem] text-paper/50">
            <span aria-hidden="true" class="grid size-[1.1rem] place-items-center rounded-full bg-paper/10 text-[.65rem] font-black text-dawn">✓</span>
            {{ $t('home.research') }} <span aria-hidden="true" class="text-paper/25">·</span> {{ $t('home.builtForTrip') }}
          </p>
        </div>
      </div>
    </section>

    <section class="page-shell pb-8" :aria-label="$t('home.featuresLabel')">
      <div class="border-b border-night-line">
        <article v-for="feature in features" :key="feature.index" class="group grid gap-5 border-t border-night-line py-10 md:grid-cols-[9rem_1fr_1.15fr] md:items-center md:gap-10">
          <span class="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-extrabold tracking-[-.06em] text-transparent [-webkit-text-stroke:1px_#f2c98a55] transition-colors group-hover:text-dawn group-hover:[-webkit-text-stroke:0]" aria-hidden="true">{{ feature.index }}</span>
          <h2 class="m-0 flex items-center gap-3 font-display text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.15] font-extrabold tracking-[-.04em]">
            <span class="text-dawn" aria-hidden="true">{{ feature.icon }}</span>{{ feature.title }}
          </h2>
          <p class="m-0 max-w-[32rem] text-[.98rem] leading-[1.7] text-paper/60">{{ feature.description }}</p>
        </article>
      </div>
    </section>

    <section class="relative overflow-hidden py-24 text-center">
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-dawn/25 to-transparent" aria-hidden="true" />
      <div class="page-shell relative flex flex-col items-center gap-7">
        <p class="m-0 text-[.7rem] font-extrabold tracking-[.18em] text-dawn">{{ $t('home.closingEyebrow') }}</p>
        <h2 class="m-0 max-w-[22ch] whitespace-pre-line font-display text-[clamp(2.2rem,5.6vw,3.8rem)] leading-[1.03] font-extrabold tracking-[-.055em]">{{ $t('home.closingTitle') }}</h2>
        <NuxtLinkLocale class="inline-flex min-h-[3.4rem] items-center justify-center gap-3 rounded-full bg-dawn px-8 font-bold text-night no-underline transition-opacity hover:opacity-90" to="/plan">{{ $t('home.buildPlan') }} <span aria-hidden="true">→</span></NuxtLinkLocale>
      </div>
    </section>
  </div>
</template>

<style scoped>
.aurora {
  position: absolute;
  border-radius: 9999px;
  filter: blur(90px);
  opacity: 0.55;
  mix-blend-mode: screen;
}

.aurora-one {
  top: -14rem;
  left: 8%;
  width: 34rem;
  height: 28rem;
  background: radial-gradient(circle at 50% 50%, #3f9a70 0%, transparent 70%);
  animation: drift-left 16s ease-in-out infinite alternate;
}

.aurora-two {
  top: -10rem;
  right: 4%;
  width: 38rem;
  height: 26rem;
  background: radial-gradient(circle at 50% 50%, #5a72a8 0%, transparent 70%);
  animation: drift-right 20s ease-in-out infinite alternate;
}

.aurora-three {
  top: 6rem;
  left: 34%;
  width: 30rem;
  height: 22rem;
  background: radial-gradient(circle at 50% 50%, #f2c98a 0%, transparent 70%);
  opacity: 0.35;
  animation: drift-left 24s ease-in-out infinite alternate-reverse;
}

@keyframes drift-left {
  from { transform: translate3d(-4%, -2%, 0) scale(1); }
  to { transform: translate3d(6%, 4%, 0) scale(1.12); }
}

@keyframes drift-right {
  from { transform: translate3d(4%, 2%, 0) scale(1.08); }
  to { transform: translate3d(-5%, 5%, 0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .aurora-one,
  .aurora-two,
  .aurora-three {
    animation: none;
  }
}
</style>
