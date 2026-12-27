<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { nextTick, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vitepress';
import ReadingProgress from './ReadingProgress.vue';
import HomeSections from './HomeSections.vue';

const { Layout } = DefaultTheme;
const route = useRoute();

let observer: IntersectionObserver | null = null;
let fallbackTimer = 0;

function revealAll(targets: HTMLElement[]) {
  targets.forEach((el) => {
    el.classList.remove('fos-anim-pending');
    el.classList.add('fos-anim-visible');
  });
}

function setupScrollReveal() {
  if (typeof window === 'undefined') return;

  if (observer) {
    observer.disconnect();
    observer = null;
  }
  if (fallbackTimer) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
  }

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>(
      '.VPFeatures .item, .fos-reveal, .fos-bento-card',
    ),
  );

  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealAll(targets);
    return;
  }

  const belowFold: HTMLElement[] = [];
  const foldY = window.innerHeight * 0.96;

  targets.forEach((el, idx) => {
    el.style.setProperty('--fos-delay', `${Math.min(idx % 6, 5) * 65}ms`);
    const rect = el.getBoundingClientRect();
    if (rect.top > foldY) {
      el.classList.add('fos-anim-pending');
      el.classList.remove('fos-anim-visible');
      belowFold.push(el);
    } else {
      el.classList.remove('fos-anim-pending');
      el.classList.add('fos-anim-visible');
    }
  });

  if (!belowFold.length) return;

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.remove('fos-anim-pending');
          el.classList.add('fos-anim-visible');
          observer?.unobserve(el);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
  );

  belowFold.forEach((el) => observer?.observe(el));

  // Failsafe: never leave any element invisible even if observer doesn't fire
  fallbackTimer = window.setTimeout(() => {
    revealAll(belowFold);
  }, 1600);
}

onMounted(() => {
  nextTick(() => {
    window.requestAnimationFrame(setupScrollReveal);
  });
});

watch(
  () => route.path,
  () => {
    nextTick(() => {
      window.setTimeout(setupScrollReveal, 60);
    });
  },
);

onUnmounted(() => {
  observer?.disconnect();
  if (fallbackTimer) window.clearTimeout(fallbackTimer);
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress />
    </template>
    <template #home-features-after>
      <HomeSections />
    </template>
  </Layout>
</template>
