<script setup>
import { useLocale } from '../../i18n';

const { t } = useLocale();

defineProps({
    featuredArticles: {
        type: Array,
        default: () => [],
    },
});

const services = [
    {
        title: '1. Administrative Management',
        description: 'A well-organized and reliable administration is the foundation of a properly functioning association.',
        responsibilities: [
            'Maintaining membership and property owner records.',
            'Organizing General Meetings.',
            'Preparing and documenting meeting minutes.',
            'Managing HOA documentation.',
            'Monitoring decisions and action points.',
        ],
    },
    {
        title: '2. Financial Management',
        description: 'Financial transparency is essential for maintaining a healthy association.',
        responsibilities: [
            'Preparing annual budgets.',
            'Managing financial administration.',
            'Processing service charges and HOA contributions.',
            'Monitoring payments and outstanding balances.',
            'Preparing financial reports.',
            'Supporting annual financial statements.',
        ],
    },
    {
        title: '3. Technical Management',
        description: 'Proper maintenance helps preserve the quality, safety, and value of your building.',
        responsibilities: [
            'Coordinating repairs and maintenance.',
            'Requesting and comparing contractor quotations.',
            'Communicating with maintenance companies and suppliers.',
            'Monitoring maintenance activities.',
            'Supporting long-term maintenance planning.',
        ],
    },
    {
        title: '4. Board Support',
        description: 'We assist HOA boards in organizing and carrying out their responsibilities.',
        responsibilities: [
            'Supporting board activities.',
            'Advising on HOA-related matters.',
            'Assisting with meetings.',
            'Following up on agreements and decisions.',
            'Acting as a point of contact for owners and suppliers.',
        ],
    },
];

const reasons = [
    {
        title: 'Personal Attention',
        description: 'Your HOA receives support tailored to its needs and circumstances.',
        icon: 'person',
    },
    {
        title: 'Transparent Communication',
        description: 'Clear information and straightforward agreements are the foundation of our collaboration.',
        icon: 'communication',
    },
    {
        title: 'Financial Transparency',
        description: 'Organized financial administration and easy-to-understand reports.',
        icon: 'financial',
    },
    {
        title: 'Proactive Maintenance',
        description: 'Attention to timely maintenance and the long-term preservation of your building.',
        icon: 'maintenance',
    },
    {
        title: 'Reliable Support',
        description: 'A dedicated partner for HOA boards and apartment owners.',
        icon: 'support',
    },
];

const approachSteps = [
    {
        number: '01',
        title: 'Initial Consultation',
        description: "We discuss your current situation, your association's needs, and the challenges your HOA may be facing.",
    },
    {
        number: '02',
        title: 'Assessment',
        description: "We review your HOA's administrative, financial, and technical situation.",
    },
    {
        number: '03',
        title: 'Tailored Management',
        description: 'We establish clear agreements and develop an approach that suits your association.',
    },
    {
        number: '04',
        title: 'Ongoing Support',
        description: "We manage the agreed responsibilities and remain involved in your HOA's day-to-day operations.",
    },
];

const frequentlyAskedQuestions = [
    {
        question: 'What does an HOA manager do?',
        answer: "An HOA manager supports a Homeowners' Association with administrative, financial, and technical responsibilities. This helps the board organize the association effectively and represent the interests of its owners.",
    },
    {
        question: 'When does an HOA need an external management company?',
        answer: 'An external manager can be helpful when the board needs professional support, better organization, or assistance with its daily responsibilities.',
    },
    {
        question: 'Can Beter VvE Beheer take over from our current management company?',
        answer: 'Yes. Depending on the agreements and circumstances, we can discuss taking over the management of your existing HOA.',
    },
    {
        question: 'What types of HOAs does Beter VvE Beheer manage?',
        answer: 'Contact us to discuss which management services are suitable for your association, taking into account its size, structure, and specific requirements.',
    },
    {
        question: 'How can I request a proposal?',
        answer: 'You can submit your details and requirements through our contact form. We will then get in touch to discuss the possibilities.',
    },
];
</script>

<template>
    <main>
        <section
            id="home"
            class="flex min-h-[560px] items-center overflow-hidden rounded bg-cover bg-center bg-no-repeat py-14 sm:min-h-[600px] sm:py-16 lg:min-h-[calc(82svh-96px)] lg:py-16"
            :style="{ backgroundImage: 'url(/images/bb-vve-home-hero-bg.jpg)' }"
        >
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="max-w-2xl">
                    <p class="text-sm font-bold uppercase text-bbcyansemidark sm:text-base">
                        {{ t('Professional HOA Management') }}
                    </p>
                    <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight text-bbcyandark sm:text-4xl lg:text-5xl">
                        {{ t('Hassle-Free HOA Management, With Personal Attention to Your Community.') }}
                    </h1>
                    <p class="mt-4 max-w-xl text-base leading-7 text-bbcyandark">
                        {{ t("A well-managed homeowners' association requires clear management, sound financial administration, and timely maintenance. Beter VvE Beheer supports your homeowners' association with professional and personalized management services. Together, we ensure your association is well-organized and your residential environment remains pleasant.") }}
                    </p>
                    <div class="mt-6 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="/contact"
                            class="inline-flex min-h-12 self-start items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                        >
                            <span class="flex items-center px-5 py-3">{{ t('Request a Free Proposal') }}</span>
                            <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                                <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                                </svg>
                            </span>
                        </a>
                        <a
                            href="/services"
                            class="inline-flex items-center text-sm font-semibold text-bborange underline underline-offset-4 transition hover:text-bbcyandark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                        >
                            {{ t('Explore Our Services') }}
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <section id="about" class="bg-white py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="mt-3 text-sm font-semibold uppercase tracking-wide text-bbcyansemidark sm:text-base">
                        {{ t('Welcome to Beter VvE Beheer') }}
                    </p>
                    <h2 class="mt-2 text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">
                        {{ t("Your Homeowners' Association in Good Hands.") }}
                    </h2>
                    <p class="mx-auto mt-5 max-w-4xl text-base leading-7 text-bbcyandark">
                        {{ t("Managing a Homeowners' Association (VvE) involves various responsibilities, from financial") }}<br class="hidden lg:block" />
                        {{ t('administration and meetings to building maintenance and communication with property owners.') }}<br class="hidden lg:block" />
                        {{ t('Beter VvE Beheer helps your association organize these responsibilities clearly and efficiently.') }}<br class="hidden lg:block" />
                        {{ t('With personal attention, transparent communication, and a practical approach, we are here to support your VvE.') }}
                    </p>
                    <a
                        href="/#about"
                        class="mt-6 inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                    >
                        <span class="flex items-center px-5 py-3">{{ t('Learn More About Us') }}</span>
                        <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 21h18v-2H3v2Zm2-4h14V5H5v12Zm2-2V7h10v8H7Zm2-6h2v2H9V9Zm4 0h2v2h-2V9Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>

        <section id="services" class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark sm:text-base">
                        {{ t('What We Do') }}
                    </p>
                    <h2 class="mt-3 text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">
                        {{ t('Everything Your HOA Needs for Professional Management.') }}
                    </h2>
                    <p class="mx-auto mt-4 max-w-3xl text-base leading-7 text-bbcyandark">
                        {{ t("We support your Homeowners' Association with its daily operations, administration, and building maintenance.") }}
                    </p>
                </div>

                <div class="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
                    <article
                        v-for="service in services"
                        :key="service.title"
                        class="bg-linear-to-r from-bbcyan to-bborange p-px"
                    >
                        <div class="h-full bg-white p-6 sm:p-8">
                            <h3 class="text-xl font-semibold text-bbcyandark">{{ t(service.title) }}</h3>
                            <p class="mt-3 text-base leading-7 text-bbcyandark">{{ t(service.description) }}</p>
                            <ul class="mt-5 flex flex-col gap-2 text-sm leading-6 text-bbcyandark">
                                <li v-for="responsibility in service.responsibilities" :key="responsibility" class="flex items-start gap-2">
                                    <svg class="mt-1 h-4 w-4 shrink-0 text-bbcyansemidark" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="m4 10 4 4 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <span>{{ t(responsibility) }}</span>
                                </li>
                            </ul>
                        </div>
                    </article>
                </div>

                <div class="mt-10 flex justify-center lg:mt-12">
                    <a
                        href="/services"
                        class="inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                    >
                        <span class="flex items-center px-5 py-3">{{ t('View All Our Services') }}</span>
                        <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 21h18v-2H3v2Zm2-4h14V5H5v12Zm2-2V7h10v8H7Zm2-6h2v2H9V9Zm4 0h2v2h-2V9Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>

        <section id="why-beter" class="bg-white py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark sm:text-base">
                        {{ t('Why Beter VvE Beheer?') }}
                    </p>
                    <h2 class="mt-3 text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">
                        {{ t('Dedicated Management. Clear Agreements. A Well-Managed HOA.') }}
                    </h2>
                    <p class="mx-auto mt-4 max-w-3xl text-base leading-7 text-bbcyandark">
                        {{ t('A good HOA manager does more than handle administration. It is about commitment, accessibility, and creating clarity for everyone within the association.') }}
                    </p>
                    <p class="mt-3 text-base font-medium leading-7 text-bbcyandark">
                        {{ t("At Beter VvE Beheer, your association's interests come first.") }}
                    </p>
                </div>

                <div class="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:mt-12">
                    <article
                        v-for="reason in reasons"
                        :key="reason.title"
                        class="bg-linear-to-r from-bbcyan to-bborange p-px"
                    >
                        <div class="flex h-full items-start gap-4 bg-white p-5">
                            <svg class="mt-1 h-6 w-6 shrink-0 text-bbcyansemidark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <template v-if="reason.icon === 'person'">
                                    <circle cx="12" cy="8" r="3.5" />
                                    <path d="M5 21v-1a7 7 0 0 1 14 0v1" />
                                </template>
                                <template v-else-if="reason.icon === 'communication'">
                                    <path d="M4 5h16v11H9l-5 4V5Z" />
                                    <path d="M8 9h8M8 12h5" />
                                </template>
                                <template v-else-if="reason.icon === 'financial'">
                                    <path d="M4 20h17M7 16v-4M12 16V7M17 16V9M21 16V4" />
                                </template>
                                <template v-else-if="reason.icon === 'maintenance'">
                                    <path d="M14.5 6a5 5 0 0 0-6.3 6.3L3 17.5 6.5 21l5.2-5.2A5 5 0 0 0 18 9.5L14.2 13 11 9.8 14.5 6Z" />
                                </template>
                                <template v-else>
                                    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
                                    <path d="m9 12 2 2 4-4" />
                                </template>
                            </svg>
                            <div>
                                <h3 class="font-semibold text-bbcyandark">{{ t(reason.title) }}</h3>
                                <p class="mt-1 text-sm leading-6 text-bbcyandark">{{ t(reason.description) }}</p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section id="approach" class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="text-sm font-semibold uppercase tracking-wide text-bbcyansemidark sm:text-base">
                        {{ t('Our Approach') }}
                    </p>
                    <h2 class="mt-3 text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">
                        {{ t('Working Together Towards a Well-Managed HOA.') }}
                    </h2>
                </div>

                <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                    <article
                        v-for="step in approachSteps"
                        :key="step.number"
                        class="relative bg-linear-to-r from-bborange to-bbcyan p-px"
                    >
                        <div class="h-full bg-bbcyansemidark p-6">
                            <p class="text-sm font-bold text-bbcyan">{{ step.number }}.</p>
                            <h3 class="mt-3 text-lg font-semibold text-white">{{ t(step.title) }}</h3>
                            <p class="mt-3 text-sm leading-6 text-white">{{ t(step.description) }}</p>
                        </div>
                        <img
                            v-if="step.number !== '04'"
                            :src="'/images/bbvve_arrow.png'"
                            alt=""
                            aria-hidden="true"
                            class="pointer-events-none absolute -right-7 top-1/2 z-10 hidden w-10 -translate-y-1/2 lg:block"
                        />
                    </article>
                </div>
            </div>
        </section>

        <section id="contact" class="relative isolate overflow-hidden bg-bbcyansemidark py-16 sm:py-20 lg:py-24">
            <img
                :src="'/images/bbvve_logo_symbol.png'"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute right-0 top-1/2 w-[32rem] -translate-y-1/2 opacity-20 sm:w-[40rem] lg:w-[56rem]"
            />
            <div class="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="text-sm font-semibold uppercase tracking-wide text-bbcyan sm:text-base">
                        {{ t('Looking for an HOA Management Partner?') }}
                    </p>
                    <h2 class="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                        {{ t('Your HOA Deserves Professional Management.') }}
                    </h2>
                    <p class="mx-auto mt-4 max-w-3xl text-base leading-7 text-white">
                        {{ t("Are you looking for a reliable partner to manage your Homeowners' Association? We would be happy to discuss how Beter VvE Beheer can support your community.") }}
                    </p>
                    <a
                        href="/contact"
                        class="mt-6 inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                    >
                        <span class="flex items-center px-5 py-3">{{ t('Request a Free Proposal') }}</span>
                        <span aria-hidden="true" class="flex w-12 items-center justify-center bg-bbcyan">
                            <svg class="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>

        <section id="faq" class="bg-white py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-4xl">
                    <h2 class="text-center text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">
                        {{ t('Frequently Asked Questions') }}
                    </h2>
                    <div class="mt-8 border-t border-bbcyan/40">
                        <details
                            v-for="(item, index) in frequentlyAskedQuestions"
                            :key="item.question"
                            :open="index === 0"
                            class="group border-b border-bbcyan/40 py-5"
                        >
                            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-bbcyandark marker:hidden">
                                {{ t(item.question) }}
                                <span class="flex h-7 w-7 shrink-0 items-center justify-center text-bbcyansemidark transition-transform group-open:rotate-45" aria-hidden="true">
                                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                </span>
                            </summary>
                            <p class="mt-4 max-w-3xl pr-10 text-sm leading-7 text-bbcyandark">
                                {{ t(item.answer) }}
                            </p>
                        </details>
                    </div>
                    <div class="mt-8 text-center">
                        <a href="/faq" class="inline-flex min-h-11 items-center justify-center px-5 py-3 text-sm font-semibold text-bborange underline underline-offset-4 transition hover:text-bbcyandark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                            {{ t('See more') }}
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <section id="articles" class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24">
            <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                <div class="mx-auto max-w-3xl text-center">
                    <h2 class="text-2xl font-bold leading-tight text-bbcyandark sm:text-3xl lg:text-4xl">{{ t('Featured Articles') }}</h2>
                    <p class="mt-4 text-base leading-7 text-bbcyandark">{{ t("Insights and practical guidance for a well-managed Homeowners' Association.") }}</p>
                    <a href="/articles" class="mt-5 inline-flex text-sm font-semibold text-bborange underline underline-offset-4 transition hover:text-bbcyandark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">{{ t('View all articles') }}</a>
                </div>

                <div v-if="featuredArticles.length" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <article v-for="article in featuredArticles" :key="article.slug" class="bg-linear-to-r from-bbcyan to-bborange p-px">
                        <a :href="`/articles/${article.slug}`" class="group flex h-full flex-col bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                            <img v-if="article.thumbnail_url" :src="article.thumbnail_url" :alt="article.title" class="aspect-[16/10] w-full object-cover" />
                            <div class="flex flex-1 flex-col p-6">
                                <p v-if="article.category" class="text-xs font-bold uppercase tracking-wide text-bbcyansemidark">{{ article.category }}</p>
                                <h3 class="mt-2 text-xl font-bold leading-snug text-bbcyandark transition group-hover:text-bborange">{{ article.title }}</h3>
                                <p v-if="article.excerpt" class="mt-3 line-clamp-3 text-sm leading-6 text-slate-700">{{ article.excerpt }}</p>
                                <span class="mt-5 inline-flex w-fit items-center text-sm font-semibold text-bborange underline underline-offset-4 transition group-hover:text-bbcyandark">{{ t('Read article') }}</span>
                            </div>
                        </a>
                    </article>
                </div>
                <p v-else class="mt-8 text-center text-sm text-slate-600">{{ t('New articles are coming soon.') }}</p>
            </div>
        </section>
    </main>
</template>
