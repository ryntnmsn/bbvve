<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { Link, useForm } from '@inertiajs/vue3';

const props = defineProps({
    article: { type: Object, default: null },
    categories: { type: Array, default: () => [] },
});

const editor = ref(null);
const previewUrl = ref(props.article?.thumbnail_url ?? null);
let objectUrl = null;
const form = useForm({
    article_category_id: props.article?.article_category_id ?? '',
    title: props.article?.title ?? '',
    excerpt: props.article?.excerpt ?? '',
    body: props.article?.body ?? '',
    status: props.article?.status ?? 'draft',
    thumbnail: null,
});

const isEditing = Boolean(props.article?.id);

onMounted(async () => {
    await nextTick();
    if (editor.value) editor.value.innerHTML = form.body;
});

onBeforeUnmount(() => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
});

function syncBody(event) {
    form.body = event.currentTarget.innerHTML;
}

function format(command, value = null) {
    editor.value?.focus();
    document.execCommand(command, false, value);
    form.body = editor.value?.innerHTML ?? '';
}

function addLink() {
    const url = window.prompt('Enter a URL');
    if (url) format('createLink', url);
}

function selectThumbnail(event) {
    const file = event.target.files?.[0] ?? null;
    form.thumbnail = file;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = file ? URL.createObjectURL(file) : null;
    previewUrl.value = objectUrl ?? props.article?.thumbnail_url ?? null;
}

function submit() {
    if (isEditing) {
        form.transform((data) => ({ ...data, _method: 'put' })).post(`/admin/articles/${props.article.id}`, { forceFormData: true });
        return;
    }

    form.post('/admin/articles', { forceFormData: true });
}
</script>

<template>
    <form class="space-y-6" @submit.prevent="submit">
        <div class="space-y-5">
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Article title</span>
                <input v-model="form.title" type="text" required maxlength="255" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10" />
                <span v-if="form.errors.title" class="text-sm text-rose-600">{{ form.errors.title }}</span>
            </label>
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Article category</span>
                <select v-model="form.article_category_id" required class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                    <option value="" disabled>Select a category</option>
                    <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
                </select>
                <span v-if="form.errors.article_category_id" class="text-sm text-rose-600">{{ form.errors.article_category_id }}</span>
                <Link v-if="!categories.length" href="/admin/article-categories/create" class="inline-block text-sm font-medium text-teal-700 hover:text-teal-900">Create an article category</Link>
            </label>
        </div>

        <label class="block space-y-2">
            <span class="text-sm font-medium text-slate-700">Short summary <span class="font-normal text-slate-400">(optional)</span></span>
            <textarea v-model="form.excerpt" rows="2" maxlength="500" class="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"></textarea>
            <span v-if="form.errors.excerpt" class="text-sm text-rose-600">{{ form.errors.excerpt }}</span>
        </label>

        <div class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Article content</span>
            <div class="overflow-hidden rounded-xl border border-slate-200 focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10">
                <div class="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2">
                    <button type="button" aria-label="Bold" title="Bold" class="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 hover:bg-white" @click="format('bold')">B</button>
                    <button type="button" aria-label="Italic" title="Italic" class="rounded-lg px-3 py-2 text-sm italic text-slate-700 hover:bg-white" @click="format('italic')">I</button>
                    <button type="button" aria-label="Underline" title="Underline" class="rounded-lg px-3 py-2 text-sm underline text-slate-700 hover:bg-white" @click="format('underline')">U</button>
                    <button type="button" aria-label="Heading" title="Heading" class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-white" @click="format('formatBlock', 'h2')">H</button>
                    <button type="button" aria-label="Bulleted list" title="Bulleted list" class="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-white" @click="format('insertUnorderedList')">• List</button>
                    <button type="button" aria-label="Numbered list" title="Numbered list" class="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-white" @click="format('insertOrderedList')">1. List</button>
                    <button type="button" aria-label="Add link" title="Add link" class="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-white" @click="addLink">Link</button>
                    <button type="button" aria-label="Quote" title="Quote" class="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-white" @click="format('formatBlock', 'blockquote')">Quote</button>
                </div>
                <div ref="editor" contenteditable="true" role="textbox" aria-label="Article content" aria-multiline="true" class="min-h-72 px-4 py-3 text-sm leading-7 text-slate-700 outline-none [&_blockquote]:border-l-4 [&_blockquote]:border-teal-300 [&_blockquote]:pl-4 [&_h2]:text-xl [&_h2]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-6" @input="syncBody"></div>
            </div>
            <span v-if="form.errors.body" class="text-sm text-rose-600">{{ form.errors.body }}</span>
        </div>

        <div class="space-y-5">
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Thumbnail image <span class="font-normal text-slate-400">(optional, JPG/PNG/WebP up to 5 MB)</span></span>
                <input type="file" accept="image/jpeg,image/png,image/webp" class="block w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-600 file:mr-4 file:border-0 file:bg-slate-50 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-100" @change="selectThumbnail" />
                <span v-if="form.errors.thumbnail" class="text-sm text-rose-600">{{ form.errors.thumbnail }}</span>
                <img v-if="previewUrl" :src="previewUrl" alt="Article thumbnail preview" class="mt-3 max-h-48 rounded-xl border border-slate-200 object-cover" />
            </label>
            <label class="block space-y-2">
                <span class="text-sm font-medium text-slate-700">Status</span>
                <select v-model="form.status" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
                <span v-if="form.errors.status" class="text-sm text-rose-600">{{ form.errors.status }}</span>
            </label>
        </div>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <Link href="/admin/articles" class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</Link>
            <button type="submit" :disabled="form.processing" class="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60">
                {{ form.processing ? 'Saving…' : isEditing ? 'Save changes' : 'Create article' }}
            </button>
        </div>
    </form>
</template>
