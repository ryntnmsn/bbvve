<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    subscriptions: {
        type: Object,
        required: true,
    },
});

function paginationLabel(label) {
    return label.replace('&laquo; ', '').replace(' &raquo;', '');
}

function formatDate(value) {
    return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}
</script>

<template>
    <Head title="Email subscriptions · Admin" />
    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div>
                <p class="text-sm font-medium text-teal-700">Audience</p>
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Email subscriptions</h1>
                <p class="mt-2 text-sm text-slate-500">View email addresses subscribed to updates.</p>
            </div>

            <section class="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                <div v-if="subscriptions.data.length" class="overflow-x-auto">
                    <table class="w-full min-w-[620px] text-left">
                        <thead class="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <tr>
                                <th class="px-6 py-4">Email address</th>
                                <th class="px-6 py-4">Subscribed</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            <tr v-for="subscription in subscriptions.data" :key="subscription.id" class="hover:bg-slate-50/50">
                                <td class="px-6 py-4 text-sm font-medium text-slate-800">{{ subscription.email }}</td>
                                <td class="px-6 py-4 text-sm text-slate-500">{{ formatDate(subscription.created_at) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="px-6 py-16 text-center">
                    <h2 class="text-lg font-semibold text-slate-900">No email subscriptions yet</h2>
                    <p class="mt-1 text-sm text-slate-500">New email subscriptions will appear here.</p>
                </div>
            </section>

            <nav v-if="subscriptions.links.length > 3" aria-label="Subscription pages" class="mt-5 flex flex-wrap justify-end gap-2">
                <Link v-for="link in subscriptions.links" :key="link.label" :href="link.url ?? '#'" :aria-disabled="!link.url" class="rounded-lg border px-3 py-2 text-sm" :class="link.active ? 'border-teal-600 bg-teal-600 text-white' : link.url ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'">{{ paginationLabel(link.label) }}</Link>
            </nav>
        </main>
    </AdminLayout>
</template>
