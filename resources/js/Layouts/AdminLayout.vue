<script setup>
import { Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

const page = usePage();
const isSidebarOpen = ref(false);
const logoutForm = useForm({});

const navigation = [
    { label: 'Overview', href: '/admin/dashboard' },
    { label: 'Articles', href: '/admin/articles' },
    { label: 'Article categories', href: '/admin/article-categories' },
    { label: 'Email subscriptions', href: '/admin/email-subscriptions' },
    { label: 'Contact inquiries', href: '/admin/contact-submissions' },
    { label: 'Users', href: '/admin/users' },
];

const activeSection = computed(() => {
    if (page.url.startsWith('/admin/articles')) {
        return 'Articles';
    }

    if (page.url.startsWith('/admin/article-categories')) {
        return 'Article categories';
    }

    if (page.url.startsWith('/admin/email-subscriptions')) {
        return 'Email subscriptions';
    }

    if (page.url.startsWith('/admin/contact-submissions')) {
        return 'Contact inquiries';
    }

    if (page.url.startsWith('/admin/users')) {
        return 'Users';
    }

    return 'Overview';
});

const subtitle = computed(() => activeSection.value === 'Overview'
    ? 'Your workspace at a glance'
    : `Manage ${activeSection.value.toLowerCase()}`);

const admin = computed(() => page.props.auth?.user ?? { id: null, name: 'Admin', email: '' });
const adminInitials = computed(() => admin.value.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase());

function signOut() {
    logoutForm.post('/admin/logout');
}
</script>

<template>
    <div class="min-h-screen bg-[#f5f7f8] text-slate-900">
        <div v-if="isSidebarOpen" class="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" @click="isSidebarOpen = false"></div>

        <aside
            class="fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0"
            :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
        >
            <div class="flex h-[88px] items-center border-b border-slate-100 px-6">
                <img :src="'/images/bbvve-logo.png'" alt="Beter VvE Beheer" class="h-auto w-[204px]" />
                <button type="button" class="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Close navigation" @click="isSidebarOpen = false">
                    <svg viewBox="0 0 20 20" fill="none" class="size-5"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
                </button>
            </div>

            <div class="px-4 pt-7">
                <p class="px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
                <nav aria-label="Admin navigation" class="mt-3 space-y-1">
                    <Link
                        v-for="item in navigation"
                        :key="item.label"
                        :href="item.href"
                        class="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition"
                        :class="activeSection === item.label ? 'bg-teal-50 text-teal-800' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'"
                        @click="isSidebarOpen = false"
                    >
                        <span class="grid size-8 place-items-center rounded-lg" :class="activeSection === item.label ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-400 group-hover:text-slate-700'">
                            <svg v-if="item.label === 'Overview'" viewBox="0 0 20 20" fill="none" class="size-[18px]"><rect x="2.5" y="2.5" width="6" height="6" rx="1.3" stroke="currentColor" stroke-width="1.5"/><rect x="11.5" y="2.5" width="6" height="6" rx="1.3" stroke="currentColor" stroke-width="1.5"/><rect x="2.5" y="11.5" width="6" height="6" rx="1.3" stroke="currentColor" stroke-width="1.5"/><rect x="11.5" y="11.5" width="6" height="6" rx="1.3" stroke="currentColor" stroke-width="1.5"/></svg>
                            <svg v-else-if="item.label === 'Articles'" viewBox="0 0 20 20" fill="none" class="size-[18px]"><path d="M5 2.8h7l3.5 3.5v10.9H5a2 2 0 0 1-2-2V4.8a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 3v4h4M6.5 10h5M6.5 13h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                            <svg v-else-if="item.label === 'Article categories'" viewBox="0 0 20 20" fill="none" class="size-[18px]"><path d="M2.5 4.5h6l2 2h7v9a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15.5v-11Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M2.5 7h15" stroke="currentColor" stroke-width="1.5"/></svg>
                            <svg v-else-if="item.label === 'Email subscriptions'" viewBox="0 0 20 20" fill="none" class="size-[18px]"><rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="m3.5 5.5 6.5 5 6.5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <svg v-else viewBox="0 0 20 20" fill="none" class="size-[18px]"><circle cx="7" cy="6" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M1.8 16.5c.5-2.8 2.4-4.2 5.2-4.2s4.7 1.4 5.2 4.2M13 3.5a3 3 0 0 1 0 5.8m1.3 3.1c2.1.6 3.3 2 3.8 4.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                        </span>
                        {{ item.label }}
                    </Link>
                </nav>
            </div>

            <div class="mt-auto p-4">
                <div class="rounded-2xl bg-slate-50 p-4">
                    <div class="flex items-center gap-3">
                        <div class="grid size-10 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-teal-300 text-xs font-bold text-slate-800">{{ adminInitials }}</div>
                        <div class="min-w-0">
                            <p class="truncate text-sm font-semibold text-slate-800">{{ admin.name }}</p>
                            <p class="truncate text-xs text-slate-500">{{ admin.email }}</p>
                        </div>
                    </div>
                    <form class="mt-4 border-t border-slate-200 pt-3" @submit.prevent="signOut">
                        <button type="submit" :disabled="logoutForm.processing" class="flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-900">
                            Sign out
                        </button>
                    </form>
                </div>
            </div>
        </aside>

        <div class="min-h-screen lg:pl-[258px]">
            <header class="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur sm:px-8">
                <div class="flex items-center gap-3">
                    <button type="button" class="-ml-2 grid size-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation" @click="isSidebarOpen = true">
                        <svg viewBox="0 0 20 20" fill="none" class="size-5"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                    </button>
                    <div>
                        <p class="text-sm font-semibold text-slate-900">{{ activeSection }}</p>
                        <p class="hidden text-xs text-slate-500 sm:block">{{ subtitle }}</p>
                    </div>
                </div>
                <div class="flex items-center gap-3 sm:gap-5">
                    <span class="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:flex">
                        <span class="size-1.5 rounded-full bg-emerald-500"></span> All systems normal
                    </span>
                    <div class="grid size-9 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white">{{ adminInitials }}</div>
                </div>
            </header>

            <div v-if="page.props.flash?.success" class="mx-auto max-w-[1440px] px-5 pt-5 sm:px-8">
                <p role="status" class="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{{ page.props.flash.success }}</p>
            </div>

            <slot />
        </div>
    </div>
</template>
