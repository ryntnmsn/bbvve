<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    user: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <Head :title="`${user.name} · Users`" />

    <AdminLayout>
        <main class="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
            <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p class="text-sm font-medium text-teal-700">User account</p>
                    <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{{ user.name }}</h1>
                </div>
                <div class="flex gap-3">
                    <Link href="/admin/users" class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">Back</Link>
                    <Link :href="`/admin/users/${user.id}/edit`" class="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">Edit user</Link>
                </div>
            </div>

            <section class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <dl class="divide-y divide-slate-100">
                    <div class="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                        <dt class="text-sm font-medium text-slate-500">Email</dt>
                        <dd class="text-sm font-semibold text-slate-800">{{ user.email }}</dd>
                    </div>
                    <div class="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                        <dt class="text-sm font-medium text-slate-500">Access level</dt>
                        <dd><span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="user.is_admin ? 'bg-teal-50 text-teal-800' : 'bg-slate-100 text-slate-600'">{{ user.is_admin ? 'Admin' : 'User' }}</span></dd>
                    </div>
                    <div class="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                        <dt class="text-sm font-medium text-slate-500">Account created</dt>
                        <dd class="text-sm text-slate-700">{{ new Date(user.created_at).toLocaleString() }}</dd>
                    </div>
                </dl>
            </section>
        </main>
    </AdminLayout>
</template>
