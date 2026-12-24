<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  tone: 'gold' | 'blue' | 'brown'
}>()

const toneClasses = {
  gold: 'bg-dawn/12 text-dawn',
  blue: 'bg-[#5a72a8]/20 text-[#a9bce8]',
  brown: 'bg-[#f1e9df]/10 text-[#d4b79b]',
} as const
</script>

<template>
  <section class="my-8 grid grid-cols-[2.7rem_1fr] gap-4 max-[560px]:grid-cols-[2rem_1fr] max-[560px]:gap-[.7rem]">
    <span :class="['grid size-10 place-items-center rounded-xl text-[1.2rem] max-[560px]:size-8 max-[560px]:text-base', toneClasses[tone]]" aria-hidden="true">{{ icon }}</span>
    <div>
      <h2 class="mt-[.1rem] mb-3 font-display text-[1.28rem] font-extrabold tracking-[-.03em]">{{ title }}</h2>
      <slot />
    </div>
  </section>
</template>
