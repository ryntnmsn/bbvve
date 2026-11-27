<script setup>
import { Head } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Body from '../../Components/Public/Body.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();

defineProps({
    featuredArticles: {
        type: Array,
        default: () => [],
    },
});
</script>

<template>
    <Head :title="`${t('Home')} · Better Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />
        <Body :featured-articles="featuredArticles" />
        <Footer />
    </div>
</template>
