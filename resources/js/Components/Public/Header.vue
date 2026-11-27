<script setup>
import { ref } from 'vue';
import { useLocale } from '../../i18n';

const { currentLocale, setLocale, t } = useLocale();
const isMobileMenuOpen = ref(false);
const navigation = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Articles', href: '/articles' },
    { label: 'Contact', href: '/contact' },
];
</script>

<template>
    <header class="border-b border-slate-200 bg-white">
        <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:flex-nowrap lg:py-5">
            <a href="/" :aria-label="t('Better Beheer home')" class="inline-flex w-fit shrink-0 items-center">
                <img :src="'/images/bbvve-logo.png'" :alt="t('Beter VvE Beheer')" class="h-auto w-44 max-w-full sm:w-52" />
            </a>

            <button
                type="button"
                class="inline-flex size-11 items-center justify-center border border-slate-200 text-bbcyandark transition hover:border-bbcyansemidark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange lg:hidden"
                :aria-label="isMobileMenuOpen ? t('Close menu') : t('Open menu')"
                :aria-expanded="isMobileMenuOpen"
                aria-controls="public-header-menu"
                @click="isMobileMenuOpen = !isMobileMenuOpen"
            >
                <svg v-if="!isMobileMenuOpen" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
                </svg>
                <svg v-else class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18" stroke-linecap="round" />
                </svg>
            </button>

            <div
                id="public-header-menu"
                class="w-full flex-col gap-5 border-t border-slate-100 pt-4 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:border-0 lg:pt-0"
                :class="isMobileMenuOpen ? 'flex' : 'hidden'"
            >
                <nav :aria-label="t('Main navigation')" class="flex flex-col items-start gap-1 lg:flex-1 lg:flex-row lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-5 lg:gap-y-2 xl:gap-x-6">
                    <a
                        v-for="item in navigation"
                        :key="item.label"
                        :href="item.href"
                        class="w-full py-2 text-sm font-medium text-bbcyandark underline-offset-4 transition hover:text-bborange hover:underline hover:decoration-3 hover:decoration-bbcyan lg:w-auto lg:py-0"
                        @click="isMobileMenuOpen = false"
                    >
                        {{ t(item.label) }}
                    </a>
                </nav>
                <div class="flex w-full flex-col items-stretch gap-3 lg:w-auto lg:shrink-0 lg:flex-row lg:items-center lg:gap-4">
                    <label for="site-language" class="sr-only">{{ t('Select language') }}</label>
                    <select
                        id="site-language"
                        :value="currentLocale"
                        :aria-label="t('Select language')"
                        class="min-h-11 min-w-0 flex-1 border border-slate-300 bg-white px-3 text-sm font-medium text-bbcyandark outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20 lg:flex-none"
                        @change="setLocale($event.target.value)"
                    >
                        <option value="en">English</option>
                        <option value="nl">Nederlands</option>
                    </select>
                    <a
                        href="/contact"
                        class="inline-flex w-fit self-start items-stretch justify-between bg-bborange text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                    >
                        <span class="flex items-center px-3 py-2.5 sm:px-4">{{ t('Get a FREE quote') }}</span>
                        <span aria-hidden="true" class="flex w-10 shrink-0 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </div>
    </header>
</template>
