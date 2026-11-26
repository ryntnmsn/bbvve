<script setup>
import { Head, Link, router } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    articles: {
        type: Object,
        required: true,
    },
});

function deleteArticle(article) {
    if (window.confirm(`Delete “${article.title}”? This cannot be undone.`)) {
        router.delete(`/admin/articles/${article.id}`);
    }
}

function paginationLabel(label) {
    return label.replace('&laquo; ', '').replace(' &raquo;', '');
}

function formatDate(value) {
    return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
}
</script>

<template>
    <Head title="Articles · Admin" />

    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <p class="text-sm font-medium text-teal-700">Content management</p>
                    <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Articles</h1>
                    <p class="mt-2 text-sm text-slate-500">Create and manage your site content.</p>
                </div>
                <Link href="/admin/articles/create" class="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 sm:self-auto">
                    <span class="text-lg leading-none">+</span> New article
                </Link>
            </div>

            <section class="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                <div v-if="articles.data.length" class="overflow-x-auto">
                    <table class="w-full min-w-[850px] text-left">
                        <thead class="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <tr>
                                <th class="px-6 py-4">Article</th>
                                <th class="px-6 py-4">Category</th>
                                <th class="px-6 py-4">Status</th>
                                <th class="px-6 py-4">Last updated</th>
                                <th class="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            <tr v-for="article in articles.data" :key="article.id" class="hover:bg-slate-50/50">
                                <td class="px-6 py-4">
                                    <Link :href="`/admin/articles/${article.id}`" class="font-semibold text-slate-800 hover:text-teal-700">{{ article.title }}</Link>
                                    <p v-if="article.excerpt" class="mt-1 max-w-xl truncate text-sm text-slate-500">{{ article.excerpt }}</p>
                                </td>
                                <td class="px-6 py-4 text-sm text-slate-600">{{ article.category || 'Uncategorized' }}</td>
                                <td class="px-6 py-4">
                                    <span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="article.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ article.status }}</span>
                                </td>
                                <td class="px-6 py-4 text-sm text-slate-500">{{ formatDate(article.updated_at) }}</td>
                                <td class="px-6 py-4">
                                    <div class="flex justify-end gap-3 text-sm font-medium">
                                        <Link :href="`/admin/articles/${article.id}/edit`" class="text-slate-500 hover:text-teal-700">Edit</Link>
                                        <button type="button" class="text-rose-600 hover:text-rose-800" @click="deleteArticle(article)">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="px-6 py-16 text-center">
                    <div class="mx-auto grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                        <svg viewBox="0 0 20 20" fill="none" class="size-6"><path d="M5 2.8h7l3.5 3.5v10.9H5a2 2 0 0 1-2-2V4.8a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 3v4h4M6.5 10h5M6.5 13h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                    </div>
                    <h2 class="mt-4 text-lg font-semibold text-slate-900">No articles yet</h2>
                    <p class="mt-1 text-sm text-slate-500">Create your first article to get started.</p>
                    <Link href="/admin/articles/create" class="mt-5 inline-flex rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">Create article</Link>
                </div>
            </section>

            <nav v-if="articles.links.length > 3" aria-label="Article pages" class="mt-5 flex flex-wrap justify-end gap-2">
                <Link v-for="link in articles.links" :key="link.label" :href="link.url ?? '#'" :aria-disabled="!link.url" class="rounded-lg border px-3 py-2 text-sm" :class="link.active ? 'border-teal-600 bg-teal-600 text-white' : link.url ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'">{{ paginationLabel(link.label) }}</Link>
            </nav>
        </main>
    </AdminLayout>
</template>
