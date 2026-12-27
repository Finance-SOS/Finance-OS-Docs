<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { nextTick, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vitepress';
import ReadingProgress from './ReadingProgress.vue';

const { Layout } = DefaultTheme;
const route = useRoute();

let observer: IntersectionObserver | null = null;

function setupScrollReveal() {
  if (typeof window === 'undefined') return;

  if (observer) {
    observer.disconnect();
    observer = null;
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
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.remove('is-visible');
    el.style.setProperty('--fos-delay', `${Math.min(idx % 6, 5) * 70}ms`);
  });

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
  );

  targets.forEach((el) => observer?.observe(el));
}

onMounted(() => {
  nextTick(setupScrollReveal);
});

watch(
  () => route.path,
  () => {
    nextTick(() => {
      window.setTimeout(setupScrollReveal, 40);
    });
  },
);

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress />
    </template>
  </Layout>
</template>
