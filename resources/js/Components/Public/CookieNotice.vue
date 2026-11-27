<script setup>
import { onMounted, ref } from 'vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();
const isVisible = ref(false);
const storageKey = 'bbvve-cookie-notice-dismissed';

onMounted(() => {
    try {
        isVisible.value = window.sessionStorage.getItem(storageKey) !== 'true';
    } catch {
        isVisible.value = true;
    }
});

function dismissNotice() {
    isVisible.value = false;

    try {
        window.sessionStorage.setItem(storageKey, 'true');
    } catch {
        // Keep the notice dismissed for the current page if browser storage is unavailable.
    }
}
</script>

<template>
    <aside
        v-if="isVisible"
        :aria-label="t('Cookie information')"
        class="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-bbcyandark text-white shadow-[0_-8px_30px_rgba(0,0,0,0.18)]"
    >
        <div class="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8">
            <p class="text-sm leading-6 text-white/90 lg:flex-1 xl:whitespace-nowrap">
                {{ t('This website uses necessary session cookies for core functionality and contact forms. We do not use analytics or advertising cookies. Read our') }}
                <a href="/privacy-policy" class="font-semibold text-white underline underline-offset-4 hover:text-white/80">{{ t('Privacy Policy') }}</a>.
            </p>
            <button
                type="button"
                class="inline-flex min-h-11 shrink-0 items-center justify-center bg-bborange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                @click="dismissNotice"
            >
                {{ t('Got it') }}
            </button>
        </div>
    </aside>
</template>
