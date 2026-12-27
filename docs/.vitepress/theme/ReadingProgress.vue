<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useData, useRoute } from 'vitepress';

const { frontmatter } = useData();
const route = useRoute();
const progress = ref(0);

let rafId = 0;

function updateProgress() {
  if (typeof window === 'undefined') return;
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop;
  const scrollable = doc.scrollHeight - window.innerHeight;
  if (scrollable <= 20) {
    progress.value = 0;
    return;
  }
  progress.value = Math.min(100, Math.max(0, (scrollTop / scrollable) * 100));
}

function onScroll() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    updateProgress();
    rafId = 0;
  });
}

onMounted(() => {
  updateProgress();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  if (rafId) window.cancelAnimationFrame(rafId);
});

watch(
  () => route.path,
  () => {
    progress.value = 0;
    window.setTimeout(updateProgress, 120);
  },
);
</script>

<template>
  <div
    v-if="frontmatter.layout !== 'home'"
    class="fos-reading-progress"
    aria-hidden="true"
  >
    <div
      class="fos-reading-progress__bar"
      :style="{ transform: `scaleX(${progress / 100})` }"
    />
  </div>
</template>
