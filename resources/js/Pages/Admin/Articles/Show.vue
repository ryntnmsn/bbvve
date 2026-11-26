<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    article: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <Head :title="`${article.title} · Articles`" />

    <AdminLayout>
        <main class="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
            <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p class="text-sm font-medium text-teal-700">Article</p>
                    <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{{ article.title }}</h1>
                </div>
                <div class="flex gap-3">
                    <Link href="/admin/articles" class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">Back</Link>
                    <Link :href="`/admin/articles/${article.id}/edit`" class="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">Edit article</Link>
                </div>
            </div>

            <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-9">
                <div class="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-5">
                    <span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="article.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ article.status }}</span>
                    <span class="text-sm text-slate-500">{{ article.category || 'Uncategorized' }}</span>
                </div>
                <img v-if="article.thumbnail_url" :src="article.thumbnail_url" :alt="article.title" class="mt-6 max-h-96 w-full rounded-xl object-cover" />
                <p v-if="article.excerpt" class="mt-6 text-lg leading-8 text-slate-600">{{ article.excerpt }}</p>
                <div class="prose prose-slate mt-7 max-w-none break-words text-sm leading-7 [&_blockquote]:border-l-4 [&_blockquote]:border-teal-300 [&_blockquote]:pl-4 [&_h2]:text-xl [&_h2]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6" v-html="article.body"></div>
            </article>
        </main>
    </AdminLayout>
</template>
