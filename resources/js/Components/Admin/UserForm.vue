<script setup>
import { Link, useForm } from '@inertiajs/vue3';

const props = defineProps({
    user: {
        type: Object,
        default: null,
    },
});

const isEditing = Boolean(props.user?.id);
const form = useForm({
    name: props.user?.name ?? '',
    email: props.user?.email ?? '',
    is_admin: Boolean(props.user?.is_admin),
    password: '',
    password_confirmation: '',
});

function submit() {
    if (isEditing) {
        form.put(`/admin/users/${props.user.id}`);

        return;
    }

    form.post('/admin/users');
}
</script>

<template>
    <form class="space-y-6" @submit.prevent="submit">
        <div class="grid gap-5 sm:grid-cols-2">
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Full name</span>
                <input v-model="form.name" type="text" required maxlength="255" autocomplete="name" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
                <span v-if="form.errors.name" class="text-sm text-rose-600">{{ form.errors.name }}</span>
            </label>

            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Email address</span>
                <input v-model="form.email" type="email" required maxlength="255" autocomplete="email" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
                <span v-if="form.errors.email" class="text-sm text-rose-600">{{ form.errors.email }}</span>
            </label>
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">{{ isEditing ? 'New password (optional)' : 'Password' }}</span>
                <input v-model="form.password" type="password" :required="!isEditing" minlength="12" autocomplete="new-password" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
                <span v-if="!isEditing" class="text-xs text-slate-400">12+ characters with upper and lowercase, a number, and a symbol.</span>
                <span v-if="form.errors.password" class="block text-sm text-rose-600">{{ form.errors.password }}</span>
            </label>

            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Confirm password</span>
                <input v-model="form.password_confirmation" type="password" :required="Boolean(form.password)" minlength="12" autocomplete="new-password" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
            </label>
        </div>

        <label class="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
            <input v-model="form.is_admin" type="checkbox" class="mt-0.5 size-4 rounded border-slate-300 accent-teal-600 focus:ring-teal-500" />
            <span>
                <span class="block text-sm font-semibold text-slate-800">Administrator access</span>
                <span class="mt-1 block text-xs leading-5 text-slate-500">Admins can manage articles, users, and other admin accounts.</span>
                <span v-if="form.errors.is_admin" class="mt-1 block text-sm text-rose-600">{{ form.errors.is_admin }}</span>
            </span>
        </label>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <Link href="/admin/users" class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</Link>
            <button type="submit" :disabled="form.processing" class="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60">
                {{ form.processing ? 'Saving…' : isEditing ? 'Save changes' : 'Create user' }}
            </button>
        </div>
    </form>
</template>
