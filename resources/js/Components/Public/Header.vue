<script setup>
import { useLocale } from '../../i18n';

const { currentLocale, setLocale, t } = useLocale();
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
        <div class="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-5 py-5 sm:px-8 md:grid-cols-[auto_1fr_auto] md:items-center">
            <a href="/" :aria-label="t('Better Beheer home')" class="inline-flex w-fit items-center">
                <img :src="'/images/bbvve-logo.png'" :alt="t('Beter VvE Beheer')" class="h-auto w-52 max-w-full" />
            </a>

            <nav :aria-label="t('Main navigation')" class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:col-start-2 md:row-start-1">
                <a
                    v-for="item in navigation"
                    :key="item.label"
                    :href="item.href"
                    class="text-sm font-medium text-bbcyandark underline-offset-4 transition hover:text-bborange hover:underline hover:decoration-3 hover:decoration-bbcyan"
                >
                    {{ t(item.label) }}
                </a>
            </nav>
            <div class="flex flex-wrap items-center gap-4 md:col-start-3 md:row-start-1 md:justify-self-end">
                <label for="site-language" class="sr-only">{{ t('Select language') }}</label>
                <select
                    id="site-language"
                    :value="currentLocale"
                    :aria-label="t('Select language')"
                    class="min-h-11 border border-slate-300 bg-white px-3 text-sm font-medium text-bbcyandark outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20"
                    @change="setLocale($event.target.value)"
                >
                    <option value="en">English</option>
                    <option value="nl">Nederlands</option>
                </select>
                <a
                    href="/contact"
                    class="inline-flex w-fit items-stretch bg-bborange text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                >
                    <span class="px-4 py-2.5">{{ t('Get a FREE quote') }}</span>
                    <span aria-hidden="true" class="flex w-10 items-center justify-center bg-bbcyan">
                        <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                        </svg>
                    </span>
                </a>
            </div>
        </div>
    </header>
</template>
