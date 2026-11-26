<script setup>
import { Head } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    submissions: {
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
    <Head title="Contact inquiries · Admin" />
    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div>
                <p class="text-sm font-medium text-teal-700">Audience</p>
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Contact inquiries</h1>
                <p class="mt-2 text-sm text-slate-500">Review messages submitted through the public contact form.</p>
            </div>

            <section class="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                <div v-if="submissions.data.length" class="divide-y divide-slate-100">
                    <article v-for="submission in submissions.data" :key="submission.id" class="p-6 sm:p-8">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 class="text-lg font-semibold text-slate-900">{{ submission.full_name }}</h2>
                                <p class="mt-1 text-sm text-slate-600"><a :href="`mailto:${submission.email}`" class="text-teal-700 underline underline-offset-2">{{ submission.email }}</a><span v-if="submission.phone"> · {{ submission.phone }}</span></p>
                            </div>
                            <time class="text-sm text-slate-500">{{ formatDate(submission.created_at) }}</time>
                        </div>
                        <dl class="mt-5 grid gap-4 text-sm sm:grid-cols-3">
                            <div><dt class="font-medium text-slate-500">HOA</dt><dd class="mt-1 text-slate-800">{{ submission.hoa_name || 'Not provided' }}</dd></div>
                            <div><dt class="font-medium text-slate-500">Apartments</dt><dd class="mt-1 text-slate-800">{{ submission.apartment_count || 'Not provided' }}</dd></div>
                            <div><dt class="font-medium text-slate-500">Support requested</dt><dd class="mt-1 text-slate-800">{{ submission.management_support }}</dd></div>
                        </dl>
                        <p class="mt-5 whitespace-pre-line text-sm leading-6 text-slate-700">{{ submission.message }}</p>
                    </article>
                </div>
                <div v-else class="px-6 py-16 text-center">
                    <h2 class="text-lg font-semibold text-slate-900">No contact inquiries yet</h2>
                    <p class="mt-1 text-sm text-slate-500">New inquiries will appear here.</p>
                </div>
            </section>

            <nav v-if="submissions.links.length > 3" aria-label="Contact inquiry pages" class="mt-5 flex flex-wrap justify-end gap-2">
                <a v-for="link in submissions.links" :key="link.label" :href="link.url ?? '#'" :aria-disabled="!link.url" class="rounded-lg border px-3 py-2 text-sm" :class="link.active ? 'border-teal-600 bg-teal-600 text-white' : link.url ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'">{{ paginationLabel(link.label) }}</a>
            </nav>
        </main>
    </AdminLayout>
</template>
