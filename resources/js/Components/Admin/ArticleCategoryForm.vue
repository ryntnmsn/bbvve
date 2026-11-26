<script setup>
import { Link, useForm } from '@inertiajs/vue3';

const props = defineProps({ category: { type: Object, default: null } });
const isEditing = Boolean(props.category?.id);
const form = useForm({
    name: props.category?.name ?? '',
    description: props.category?.description ?? '',
});

function submit() {
    if (isEditing) {
        form.put(`/admin/article-categories/${props.category.id}`);
        return;
    }

    form.post('/admin/article-categories');
}
</script>

<template>
    <form class="space-y-6" @submit.prevent="submit">
        <label class="block space-y-2">
            <span class="text-sm font-medium text-slate-700">Category name</span>
            <input v-model="form.name" type="text" required maxlength="255" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
            <span v-if="form.errors.name" class="text-sm text-rose-600">{{ form.errors.name }}</span>
        </label>

        <label class="block space-y-2">
            <span class="text-sm font-medium text-slate-700">Description <span class="font-normal text-slate-400">(optional)</span></span>
            <textarea v-model="form.description" rows="4" maxlength="1000" class="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"></textarea>
            <span v-if="form.errors.description" class="text-sm text-rose-600">{{ form.errors.description }}</span>
        </label>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <Link href="/admin/article-categories" class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</Link>
            <button type="submit" :disabled="form.processing" class="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60">
                {{ form.processing ? 'Saving…' : isEditing ? 'Save changes' : 'Create category' }}
            </button>
        </div>
    </form>
</template>
