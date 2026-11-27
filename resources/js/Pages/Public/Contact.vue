<script setup>
import { Head, useForm, usePage } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();

const page = usePage();
const supportOptions = [
    'Administrative Management',
    'Financial Management',
    'Technical Management',
    'Complete HOA Management',
    'Other',
];

const form = useForm({
    full_name: '',
    email: '',
    phone: '',
    hoa_name: '',
    apartment_count: '',
    management_support: '',
    message: '',
    privacy_accepted: false,
});

function submit() {
    form.post('/contact/inquiries', {
        onSuccess: () => form.reset(),
    });
}
</script>

<template>
    <Head :title="`${t('Contact Us')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <p class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark sm:text-base">{{ t('Get in Touch') }}</p>
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t("Let's Start a Conversation.") }}</h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">{{ t('Does your HOA need professional management support? Are you looking for a new HOA management partner, or would you simply like to learn more about our services? We would be happy to discuss the possibilities with you.') }}</p>
                    </div>
                </div>
            </section>

            <section class="py-16 sm:py-20 lg:py-24">
                <div class="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>
                        <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Contact Information') }}</p>
                        <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{{ t("We're Here to Help.") }}</h2>
                        <p class="mt-4 text-base leading-7">{{ t('Do you have a question or want to arrange an introductory meeting? Contact us by phone, email, or through our contact form.') }}</p>

                        <dl class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                            <div class="border-l-2 border-bborange pl-4">
                                <dt class="text-sm font-semibold text-bbcyansemidark">{{ t('Phone') }}</dt>
                                <dd class="mt-1 text-base">{{ t('[Phone Number]') }}</dd>
                            </div>
                            <div class="border-l-2 border-bborange pl-4">
                                <dt class="text-sm font-semibold text-bbcyansemidark">{{ t('Email') }}</dt>
                                <dd class="mt-1 text-base">{{ t('[Email Address]') }}</dd>
                            </div>
                            <div class="border-l-2 border-bborange pl-4">
                                <dt class="text-sm font-semibold text-bbcyansemidark">{{ t('Address') }}</dt>
                                <dd class="mt-1 text-base">{{ t('[Business Address]') }}</dd>
                            </div>
                            <div class="border-l-2 border-bborange pl-4">
                                <dt class="text-sm font-semibold text-bbcyansemidark">{{ t('Opening Hours') }}</dt>
                                <dd class="mt-1 text-base">{{ t('[Business Hours]') }}</dd>
                            </div>
                        </dl>
                    </div>

                    <div id="contact-form" class="bg-linear-to-r from-bbcyan to-bborange p-px">
                        <div class="h-full bg-white p-6 sm:p-9 lg:p-10">
                            <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Contact Form') }}</p>
                            <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{{ t('Request a Free, No-Obligation Proposal.') }}</h2>
                            <p class="mt-3 text-base leading-7">{{ t('Complete the form below with your details. We will get back to you as soon as possible.') }}</p>

                            <p v-if="page.props.flash?.success" role="status" class="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{{ t(page.props.flash.success) }}</p>

                            <form class="mt-7 space-y-5" @submit.prevent="submit">
                                <div class="grid gap-5 sm:grid-cols-2">
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('Full Name') }} <span class="text-bborange">*</span></span>
                                        <input v-model="form.full_name" type="text" name="full_name" autocomplete="name" required maxlength="255" class="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20" />
                                        <span v-if="form.errors.full_name" class="block text-sm text-red-700">{{ form.errors.full_name }}</span>
                                    </label>
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('Email Address') }} <span class="text-bborange">*</span></span>
                                        <input v-model="form.email" type="email" name="email" autocomplete="email" required maxlength="255" class="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20" />
                                        <span v-if="form.errors.email" class="block text-sm text-red-700">{{ form.errors.email }}</span>
                                    </label>
                                </div>

                                <div class="grid gap-5 sm:grid-cols-2">
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('Phone Number') }}</span>
                                        <input v-model="form.phone" type="tel" name="phone" autocomplete="tel" maxlength="50" class="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20" />
                                        <span v-if="form.errors.phone" class="block text-sm text-red-700">{{ form.errors.phone }}</span>
                                    </label>
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('HOA Name') }}</span>
                                        <input v-model="form.hoa_name" type="text" name="hoa_name" maxlength="255" class="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20" />
                                        <span v-if="form.errors.hoa_name" class="block text-sm text-red-700">{{ form.errors.hoa_name }}</span>
                                    </label>
                                </div>

                                <div class="grid gap-5 sm:grid-cols-2">
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('Number of Apartments') }}</span>
                                        <input v-model="form.apartment_count" type="number" name="apartment_count" min="1" max="100000" class="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20" />
                                        <span v-if="form.errors.apartment_count" class="block text-sm text-red-700">{{ form.errors.apartment_count }}</span>
                                    </label>
                                    <label class="block space-y-2">
                                        <span class="text-sm font-medium">{{ t('How Can We Help You?') }} <span class="text-bborange">*</span></span>
                                        <select v-model="form.management_support" name="management_support" required class="w-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20">
                                            <option disabled value="">{{ t('Select a service') }}</option>
                                            <option v-for="option in supportOptions" :key="option" :value="option">{{ t(option) }}</option>
                                        </select>
                                        <span v-if="form.errors.management_support" class="block text-sm text-red-700">{{ form.errors.management_support }}</span>
                                    </label>
                                </div>

                                <label class="block space-y-2">
                                    <span class="text-sm font-medium">{{ t('Your Message') }} <span class="text-bborange">*</span></span>
                                    <textarea v-model="form.message" name="message" required maxlength="10000" rows="5" class="w-full resize-y border border-slate-300 px-4 py-3 text-sm leading-6 outline-none transition focus:border-bbcyansemidark focus:ring-2 focus:ring-bbcyan/20"></textarea>
                                    <span v-if="form.errors.message" class="block text-sm text-red-700">{{ form.errors.message }}</span>
                                </label>

                                <label class="flex items-start gap-3">
                                    <input v-model="form.privacy_accepted" type="checkbox" name="privacy_accepted" required class="mt-0.5 size-4 shrink-0 accent-bborange focus:ring-bborange" />
                                    <span class="text-sm leading-6">{{ t('I agree to the') }} <a href="/privacy-policy" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange">{{ t('Privacy Policy') }}</a>. <span class="text-bborange">*</span></span>
                                </label>
                                <span v-if="form.errors.privacy_accepted" class="block text-sm text-red-700">{{ form.errors.privacy_accepted }}</span>

                                <button type="submit" :disabled="form.processing" class="inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                                    <span class="flex items-center px-5 py-3">{{ form.processing ? t('Sending…') : t('Send Inquiry') }}</span>
                                    <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                                        <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24"><path d="M2.5 12 21 3.5l-5.5 17-3.2-7.1L2.5 12Zm11.1.3 2.4 5.3 2.8-8.7-5.2 3.4Z" /></svg>
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section class="relative isolate overflow-hidden bg-[#3b7372] py-16 text-white sm:py-20 lg:py-24">
                <img :src="'/images/bbvve_logo_symbol.png'" alt="" aria-hidden="true" class="pointer-events-none absolute -right-7 top-1/2 w-[32rem] -translate-y-1/2 opacity-[0.08] sm:w-[40rem] lg:w-[56rem]" />
                <div class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
                    <div class="max-w-3xl">
                        <h2 class="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">{{ t('Together, We Can Make HOA Management Better.') }}</h2>
                        <p class="mt-4 text-base leading-7 text-white">{{ t("A well-organized Homeowners' Association starts with a good conversation. We would love to hear what your association needs.") }}</p>
                    </div>
                    <a href="#contact-form" class="inline-flex min-h-12 shrink-0 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                        <span class="flex items-center px-5 py-3">{{ t('Get in Touch') }}</span>
                        <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" /></svg>
                        </span>
                    </a>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
