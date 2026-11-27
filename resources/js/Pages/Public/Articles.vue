<script setup>
import { Head, Link } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t, currentLocale } = useLocale();

defineProps({
    articles: {
        type: Object,
        required: true,
    },
});

function paginationLabel(label) {
    return t(label.replace('&laquo; ', '').replace(' &raquo;', ''));
}

function formatDate(value) {
    return new Intl.DateTimeFormat(currentLocale.value, { dateStyle: 'medium' }).format(new Date(value));
}
</script>

<template>
    <Head :title="`${t('Articles')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <p class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark sm:text-base">{{ t('Insights and Guidance') }}</p>
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t('Articles') }}</h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
                            {{ t("Practical insights and guidance for Homeowners' Associations and apartment owners.") }}
                        </p>
                    </div>
                </div>
            </section>

            <section class="py-16 sm:py-20 lg:py-24">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div v-if="articles.data.length" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <article v-for="article in articles.data" :key="article.slug" class="bg-linear-to-r from-bbcyan to-bborange p-px">
                            <a :href="`/articles/${article.slug}`" class="group flex h-full flex-col bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                                <img v-if="article.thumbnail_url" :src="article.thumbnail_url" :alt="t(article.title)" class="aspect-[16/10] w-full object-cover" />
                                <div class="flex flex-1 flex-col p-6">
                                    <p v-if="article.category" class="text-xs font-bold uppercase tracking-wide text-bbcyansemidark">{{ t(article.category) }}</p>
                                    <h2 class="mt-2 text-xl font-bold leading-snug text-bbcyandark transition group-hover:text-bborange">{{ t(article.title) }}</h2>
                                    <p class="mt-2 text-xs font-medium text-slate-500">{{ t('Updated') }} {{ formatDate(article.updated_at) }}</p>
                                    <p v-if="article.excerpt" class="mt-3 line-clamp-3 text-sm leading-6 text-slate-700">{{ t(article.excerpt) }}</p>
                                    <span class="mt-5 inline-flex w-fit items-center text-sm font-semibold text-bborange underline underline-offset-4 transition group-hover:text-bbcyandark">{{ t('Read article') }}</span>
                                </div>
                            </a>
                        </article>
                    </div>

                    <div v-else class="mx-auto max-w-2xl py-12 text-center">
                        <h2 class="text-2xl font-bold text-bbcyandark">{{ t('No articles yet') }}</h2>
                        <p class="mt-3 text-base leading-7 text-slate-600">{{ t('New articles and practical guidance are coming soon.') }}</p>
                    </div>

                    <nav v-if="articles.links.length > 3" :aria-label="t('Article pages')" class="mt-10 flex flex-wrap justify-center gap-2">
                        <Link
                            v-for="link in articles.links"
                            :key="link.label"
                            :href="link.url ?? '#'"
                            :aria-disabled="!link.url"
                            :aria-current="link.active ? 'page' : undefined"
                            class="inline-flex min-h-10 items-center border px-3 py-2 text-sm transition"
                            :class="link.active ? 'border-bbcyandark bg-bbcyandark text-white' : link.url ? 'border-slate-200 bg-white text-bbcyandark hover:border-bbcyansemidark hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'"
                        >
                            {{ paginationLabel(link.label) }}
                        </Link>
                    </nav>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
