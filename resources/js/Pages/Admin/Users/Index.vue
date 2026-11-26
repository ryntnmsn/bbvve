<script setup>
import { Head, Link, router, usePage } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';

defineProps({
    users: {
        type: Object,
        required: true,
    },
});

const page = usePage();

function deleteUser(user) {
    if (user.id === page.props.auth.user.id) {
        return;
    }

    if (window.confirm(`Delete ${user.name}'s account? This cannot be undone.`)) {
        router.delete(`/admin/users/${user.id}`);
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
    <Head title="Users · Admin" />

    <AdminLayout>
        <main class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10">
            <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <p class="text-sm font-medium text-teal-700">Workspace access</p>
                    <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Users</h1>
                    <p class="mt-2 text-sm text-slate-500">Manage accounts and administrator access.</p>
                </div>
                <Link href="/admin/users/create" class="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 sm:self-auto">
                    <span class="text-lg leading-none">+</span> New user
                </Link>
            </div>

            <p v-if="page.props.errors.user" role="alert" class="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{{ page.props.errors.user }}</p>

            <section class="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                <div v-if="users.data.length" class="overflow-x-auto">
                    <table class="w-full min-w-[760px] text-left">
                        <thead class="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <tr>
                                <th class="px-6 py-4">User</th>
                                <th class="px-6 py-4">Role</th>
                                <th class="px-6 py-4">Created</th>
                                <th class="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            <tr v-for="user in users.data" :key="user.id" class="hover:bg-slate-50/50">
                                <td class="px-6 py-4">
                                    <Link :href="`/admin/users/${user.id}`" class="font-semibold text-slate-800 hover:text-teal-700">{{ user.name }}</Link>
                                    <p class="mt-1 text-sm text-slate-500">{{ user.email }}</p>
                                </td>
                                <td class="px-6 py-4">
                                    <span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="user.is_admin ? 'bg-teal-50 text-teal-800' : 'bg-slate-100 text-slate-600'">{{ user.is_admin ? 'Admin' : 'User' }}</span>
                                </td>
                                <td class="px-6 py-4 text-sm text-slate-500">{{ formatDate(user.created_at) }}</td>
                                <td class="px-6 py-4">
                                    <div class="flex justify-end gap-3 text-sm font-medium">
                                        <Link :href="`/admin/users/${user.id}/edit`" class="text-slate-500 hover:text-teal-700">Edit</Link>
                                        <button type="button" :disabled="user.id === page.props.auth.user.id" class="text-rose-600 hover:text-rose-800 disabled:cursor-not-allowed disabled:text-slate-300" @click="deleteUser(user)">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="px-6 py-16 text-center">
                    <div class="mx-auto grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                        <svg viewBox="0 0 20 20" fill="none" class="size-6"><circle cx="7" cy="6" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M1.8 16.5c.5-2.8 2.4-4.2 5.2-4.2s4.7 1.4 5.2 4.2M13 3.5a3 3 0 0 1 0 5.8m1.3 3.1c2.1.6 3.3 2 3.8 4.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                    </div>
                    <h2 class="mt-4 text-lg font-semibold text-slate-900">No users found</h2>
                    <p class="mt-1 text-sm text-slate-500">Create a user account to give someone access.</p>
                    <Link href="/admin/users/create" class="mt-5 inline-flex rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">Create user</Link>
                </div>
            </section>

            <nav v-if="users.links.length > 3" aria-label="User pages" class="mt-5 flex flex-wrap justify-end gap-2">
                <Link v-for="link in users.links" :key="link.label" :href="link.url ?? '#'" :aria-disabled="!link.url" class="rounded-lg border px-3 py-2 text-sm" :class="link.active ? 'border-teal-600 bg-teal-600 text-white' : link.url ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50' : 'pointer-events-none border-slate-100 text-slate-300'">{{ paginationLabel(link.label) }}</Link>
            </nav>
        </main>
    </AdminLayout>
</template>
