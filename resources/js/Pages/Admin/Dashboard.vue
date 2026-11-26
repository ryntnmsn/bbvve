<script setup>
import { Head } from '@inertiajs/vue3';
import AdminLayout from '../../Layouts/AdminLayout.vue';

defineProps({
    counts: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <Head title="Overview · Admin" />

    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div>
                <p class="text-sm font-medium text-teal-700">Workspace</p>
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Overview</h1>
                <p class="mt-2 text-sm text-slate-500">A quick view of your users, articles, and subscribers.</p>
            </div>

            <section aria-label="Workspace totals" class="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
                    <p class="text-sm font-medium text-slate-500">Users</p>
                    <p class="mt-4 text-4xl font-semibold tracking-tight text-slate-950">{{ counts.users.toLocaleString() }}</p>
                    <p class="mt-2 text-sm text-slate-400">Registered accounts</p>
                </article>
                <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
                    <p class="text-sm font-medium text-slate-500">Articles</p>
                    <p class="mt-4 text-4xl font-semibold tracking-tight text-slate-950">{{ counts.articles.toLocaleString() }}</p>
                    <p class="mt-2 text-sm text-slate-400">Total articles</p>
                </article>
                <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
                    <p class="text-sm font-medium text-slate-500">Email subscriptions</p>
                    <p class="mt-4 text-4xl font-semibold tracking-tight text-slate-950">{{ counts.subscriptions.toLocaleString() }}</p>
                    <p class="mt-2 text-sm text-slate-400">Subscribed email addresses</p>
                </article>
            </section>
        </main>
    </AdminLayout>
</template>
