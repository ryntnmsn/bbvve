<script setup>
import { Head, useForm } from '@inertiajs/vue3';

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

function submitLogin() {
    form.post('/admin/login', {
        onFinish: () => form.reset('password'),
    });
}
</script>

<template>
    <Head title="Admin sign in" />

    <main class="relative grid min-h-screen place-items-center overflow-hidden bg-[#f4f7f8] px-5 py-12 text-slate-900">
        <div aria-hidden="true" class="pointer-events-none absolute -left-28 -top-32 size-96 rounded-full bg-orange-200/40 blur-3xl"></div>
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-36 -right-20 size-[28rem] rounded-full bg-teal-200/40 blur-3xl"></div>

        <section class="relative w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
            <div class="flex justify-center">
                <img :src="'/images/bbvve-logo.png'" alt="Beter VvE Beheer" class="h-auto w-64 max-w-full" />
            </div>

            <div class="mt-9 text-center">
                <p class="text-sm leading-6 text-slate-500">Sign in to manage your workspace.</p>
            </div>

            <form class="mt-8 space-y-5" @submit.prevent="submitLogin">
                <label class="block space-y-2">
                    <span class="text-sm font-medium text-slate-700">Email address</span>
                    <input
                        type="email"
                        name="email"
                        autocomplete="username"
                        placeholder="admin@example.com"
                        v-model="form.email"
                        required
                        class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    />
                    <span v-if="form.errors.email" class="block text-sm text-rose-600">{{ form.errors.email }}</span>
                </label>

                <label class="block space-y-2">
                    <span class="text-sm font-medium text-slate-700">Password</span>
                    <input
                        type="password"
                        name="password"
                        autocomplete="current-password"
                        placeholder="Enter your password"
                        v-model="form.password"
                        required
                        class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    />
                    <span v-if="form.errors.password" class="block text-sm text-rose-600">{{ form.errors.password }}</span>
                </label>

                <div class="flex items-center justify-between gap-4 text-sm">
                    <label class="flex items-center gap-2 text-slate-600">
                        <input v-model="form.remember" type="checkbox" class="size-4 rounded border-slate-300 accent-teal-600 focus:ring-teal-500" />
                        Remember me
                    </label>
                </div>

                <button
                    type="submit"
                    :disabled="form.processing"
                    class="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
                >
                    {{ form.processing ? 'Signing in…' : 'Sign in' }}
                </button>
            </form>
        </section>
    </main>
</template>
