<script setup>
import { Head, Link, router } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({ categories: { type: Object, required: true } });

function deleteCategory(category) {
    const message = category.articles_count
        ? `Delete “${category.name}”? Its ${category.articles_count} article(s) will become uncategorized.`
        : `Delete “${category.name}”? This cannot be undone.`;

    if (window.confirm(message)) router.delete(`/admin/article-categories/${category.id}`);
}

function paginationLabel(label) {
    return label.replace('&laquo; ', '').replace(' &raquo;', '');
}
</script>

<template>
    <Head title="Article categories · Admin" />
    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <p class="text-sm font-medium text-teal-700">Content management</p>
                    <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Article categories</h1>
                    <p class="mt-2 text-sm text-slate-500">Organize articles into categories.</p>
                </div>
                <Link href="/admin/article-categories/create" class="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 sm:self-auto">
                    <span class="text-lg leading-none">+</span> New category
                </Link>
            </div>

            <section class="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                <div v-if="categories.data.length" class="overflow-x-auto">
                    <table class="w-full min-w-[680px] text-left">
                        <thead class="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <tr>
                                <th class="px-6 py-4">Category</th>
                                <th class="px-6 py-4">Articles</th>
                                <th class="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            <tr v-for="category in categories.data" :key="category.id" class="hover:bg-slate-50/50">
                                <td class="px-6 py-4">
                                    <p class="font-semibold text-slate-800">{{ category.name }}</p>
                                    <p v-if="category.description" class="mt-1 max-w-2xl truncate text-sm text-slate-500">{{ category.description }}</p>
                                </td>
                                <td class="px-6 py-4 text-sm text-slate-500">{{ category.articles_count }}</td>
                                <td class="px-6 py-4">
                                    <div class="flex justify-end gap-3 text-sm font-medium">
                                        <Link :href="`/admin/article-categories/${category.id}/edit`" class="text-slate-500 hover:text-teal-700">Edit</Link>
                                        <button type="button" class="text-rose-600 hover:text-rose-800" @click="deleteCategory(category)">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="px-6 py-16 text-center">
                    <h2 class="text-lg font-semibold text-slate-900">No categories yet</h2>
                    <p class="mt-1 text-sm text-slate-500">Create a category before adding articles.</p>
                    <Link href="/admin/article-categories/create" class="mt-5 inline-flex rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">Create category</Link>
                </div>
            </section>

            <nav v-if="categories.links.length > 3" aria-label="Category pages" class="mt-5 flex flex-wrap justify-end gap-2">
                <Link v-for="link in categories.links" :key="link.label" :href="link.url ?? '#'" :aria-disabled="!link.url" class="rounded-lg border px-3 py-2 text-sm" :class="link.active ? 'border-teal-600 bg-teal-600 text-white' : link.url ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'">{{ paginationLabel(link.label) }}</Link>
            </nav>
        </main>
    </AdminLayout>
</template>
