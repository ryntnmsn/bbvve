<script setup>
import { Head } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';
import ArticleCategoryForm from '../../../Components/Admin/ArticleCategoryForm.vue';

defineProps({ category: { type: Object, required: true } });
</script>

<template>
    <Head title="Edit article category · Admin" />
    <AdminLayout>
        <main class="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
            <div class="mb-6">
                <p class="text-sm font-medium text-teal-700">Content management</p>
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Edit article category</h1>
                <p class="mt-2 text-sm text-slate-500">Update {{ category.name }}.</p>
            </div>
            <section class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
                <ArticleCategoryForm :category="category" />
            </section>
        </main>
    </AdminLayout>
</template>
