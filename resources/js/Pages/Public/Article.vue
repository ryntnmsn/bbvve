<script setup>
import { computed } from 'vue';
import { Head } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { translateHtml, useLocale } from '../../i18n';

const { t } = useLocale();

const props = defineProps({
    article: {
        type: Object,
        required: true,
    },
});

const localizedBody = computed(() => translateHtml(props.article.body));
</script>

<template>
    <Head :title="`${t(article.title)} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />
        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
                <div class="mx-auto w-full max-w-4xl px-5 sm:px-8">
                    <a href="/articles" class="text-sm font-semibold text-bborange underline underline-offset-4 hover:text-bbcyandark">{{ t('← Back to all articles') }}</a>
                    <p v-if="article.category" class="mt-8 text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t(article.category) }}</p>
                    <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t(article.title) }}</h1>
                    <p v-if="article.excerpt" class="mt-5 text-lg leading-8 text-slate-700">{{ t(article.excerpt) }}</p>
                    <img v-if="article.thumbnail_url" :src="article.thumbnail_url" :alt="t(article.title)" class="mt-8 max-h-[30rem] w-full object-cover" />
                </div>
            </section>

            <article class="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
                <div class="article-content max-w-none break-words text-base leading-8" v-html="localizedBody"></div>
            </article>
        </main>
        <Footer />
    </div>
</template>

<style scoped>
.article-content :deep(p) {
    margin-top: 1rem;
}

.article-content :deep(h2) {
    margin-top: 2rem;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.3;
}

.article-content :deep(h3) {
    margin-top: 1.5rem;
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
}

.article-content :deep(ul) {
    margin-top: 1rem;
    list-style: disc;
    padding-left: 1.5rem;
}

.article-content :deep(ol) {
    margin-top: 1rem;
    list-style: decimal;
    padding-left: 1.5rem;
}

.article-content :deep(blockquote) {
    margin-top: 1.5rem;
    border-left: 4px solid var(--color-bbcyansemidark);
    padding-left: 1rem;
    color: #475569;
}

.article-content :deep(a) {
    color: var(--color-bborange);
    text-decoration: underline;
    text-underline-offset: 3px;
}
</style>
