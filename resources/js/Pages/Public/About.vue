<script setup>
import { Head } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();

const values = [
    {
        title: 'Reliability',
        description: "Keeping our commitments and handling your association's responsibilities with care and professionalism.",
    },
    {
        title: 'Transparency',
        description: 'Providing clear communication and insight into management activities and financial matters.',
    },
    {
        title: 'Commitment',
        description: 'Paying attention to the people, the building, and the interests of every association.',
    },
    {
        title: 'Professionalism',
        description: 'Maintaining an organized approach and focusing on quality across all aspects of HOA management.',
    },
];
</script>

<template>
    <Head :title="`${t('About Us')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <p class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark sm:text-base">{{ t('About Us') }}</p>
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            {{ t('Committed to Your Building. Dedicated to Your Association.') }}
                        </h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
                            {{ t('We believe that effective HOA management starts with personal attention, clear communication, and a professional approach.') }}
                        </p>
                        <a href="/contact" class="mt-7 inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                            <span class="flex items-center px-5 py-3">{{ t('Get in Touch') }}</span>
                            <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                                <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" /></svg>
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            <section class="py-16 sm:py-20 lg:py-24">
                <div class="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>
                        <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('About Beter VvE Beheer') }}</p>
                        <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{{ t("Your Reliable Partner for Homeowners' Association Management.") }}</h2>
                    </div>
                    <div class="flex flex-col gap-4 text-base leading-7">
                        <p>{{ t('A well-managed HOA creates peace of mind, clarity, and a pleasant living environment.') }}</p>
                        <p>{{ t("Beter VvE Beheer focuses on supporting and managing Homeowners' Associations. We understand that every association is different and that effective management requires a tailored approach.") }}</p>
                        <p>{{ t('That is why we look beyond daily responsibilities and consider the interests and long-term plans of your association.') }}</p>
                    </div>
                </div>
            </section>

            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
                <div class="mx-auto grid w-full max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
                    <article class="bg-linear-to-r from-bbcyan to-bborange p-px">
                        <div class="h-full bg-white p-6 sm:p-9">
                            <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Our Mission') }}</p>
                            <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{{ t('Making HOA management straightforward.') }}</h2>
                            <p class="mt-4 text-base leading-7">{{ t('To make HOA management accessible, organized, and straightforward by providing associations with reliable services, transparent communication, and a personalized approach.') }}</p>
                        </div>
                    </article>
                    <article class="bg-linear-to-r from-bbcyan to-bborange p-px">
                        <div class="h-full bg-white p-6 sm:p-9">
                            <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Our Vision') }}</p>
                            <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{{ t('Well-organized associations for the future.') }}</h2>
                            <p class="mt-4 text-base leading-7">{{ t("We strive to create well-organized Homeowners' Associations where owners are properly informed, boards can operate effectively, and buildings are maintained responsibly and sustainably.") }}</p>
                        </div>
                    </article>
                </div>
            </section>

            <section class="py-16 sm:py-20 lg:py-24">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="mx-auto max-w-3xl text-center">
                        <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Our Values') }}</p>
                        <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{{ t('What We Stand For') }}</h2>
                    </div>

                    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        <article v-for="(value, index) in values" :key="value.title" class="bg-linear-to-r from-bbcyan to-bborange p-px">
                            <div class="h-full bg-white p-6 sm:p-7">
                                <p class="text-sm font-bold text-bborange">0{{ index + 1 }}.</p>
                                <h3 class="mt-3 text-lg font-semibold">{{ t(value.title) }}</h3>
                                <p class="mt-3 text-sm leading-6">{{ t(value.description) }}</p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
                <div class="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>
                        <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark">{{ t('Our Approach') }}</p>
                        <h2 class="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">{{ t('Personal Contact. Professional Support.') }}</h2>
                    </div>
                    <div class="flex flex-col gap-4 text-base leading-7">
                        <p>{{ t('We believe it is important that you know who your point of contact is and where to turn whenever you have questions.') }}</p>
                        <p>{{ t("Through direct communication and clear agreements, we work together towards a well-organized Homeowners' Association.") }}</p>
                        <a href="/services" class="mt-2 inline-flex w-fit items-center text-sm font-semibold text-bborange underline underline-offset-4 transition hover:text-bbcyandark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">{{ t('Explore our management services') }}</a>
                    </div>
                </div>
            </section>

            <section class="relative isolate overflow-hidden bg-[#3b7372] py-16 text-white sm:py-20 lg:py-24">
                <img :src="'/images/bbvve_logo_symbol.png'" alt="" aria-hidden="true" class="pointer-events-none absolute -right-7 top-1/2 w-[32rem] -translate-y-1/2 opacity-[0.08] sm:w-[40rem] lg:w-[56rem]" />
                <div class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
                    <div class="max-w-3xl">
                        <h2 class="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">{{ t("Let's Work Together Towards Better HOA Management.") }}</h2>
                        <p class="mt-4 text-base leading-7 text-white">{{ t('Discover how Beter VvE Beheer can support your association.') }}</p>
                    </div>
                    <a href="/contact" class="inline-flex min-h-12 shrink-0 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                        <span class="flex items-center px-5 py-3">{{ t('Schedule an Introduction') }}</span>
                        <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" /></svg>
                        </span>
                    </a>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
