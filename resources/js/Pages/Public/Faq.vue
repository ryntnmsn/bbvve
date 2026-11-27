<script setup>
import { Head } from '@inertiajs/vue3';
import { ref } from 'vue';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();

const openQuestion = ref(null);

function toggleQuestion(questionNumber) {
    openQuestion.value = openQuestion.value === questionNumber ? null : questionNumber;
}

const sections = [
    {
        title: 'General Questions',
        startNumber: 1,
        questions: [
            {
                question: "What is a Homeowners' Association (VvE)?",
                answer: 'A Homeowners\' Association is an organization in which apartment owners share responsibility for managing and maintaining the common areas and shared facilities of a residential building.',
            },
            {
                question: 'What does an HOA management company do?',
                answer: 'An HOA management company supports the association with administrative, financial, and technical responsibilities. The exact services depend on the agreed management package.',
            },
            {
                question: 'Is hiring an external HOA manager mandatory?',
                answer: 'No. An HOA can manage its own affairs. However, an external management company can provide professional support, expertise, and assistance with daily operations.',
            },
        ],
    },
    {
        title: 'Administrative Management',
        startNumber: 4,
        questions: [
            {
                question: 'Does Beter VvE Beheer assist with General Meetings?',
                answer: 'Depending on the agreed services, we can assist with preparing, organizing, documenting, and following up on General Meetings (ALV).',
            },
            {
                question: 'Are important HOA documents managed and maintained?',
                answer: 'Yes. Document management can be part of our administrative services. This may include meeting minutes, correspondence, meeting documents, and relevant HOA records.',
            },
        ],
    },
    {
        title: 'Financial Management',
        startNumber: 6,
        questions: [
            {
                question: 'What is included in financial HOA management?',
                answer: 'This may include annual budgets, service charge administration, invoice processing, payment monitoring, and financial reporting.',
            },
            {
                question: 'What are HOA contributions?',
                answer: 'HOA contributions are recurring payments made by apartment owners to cover shared expenses, such as maintenance, insurance, and reserve funds.',
            },
        ],
    },
    {
        title: 'Technical Management',
        startNumber: 8,
        questions: [
            {
                question: 'What is an MJOP?',
                answer: "A Multi-Year Maintenance Plan (Meerjarenonderhoudsplan or MJOP) provides an overview of a building's expected maintenance requirements over an extended period, including estimated costs and planning.",
            },
            {
                question: 'Who is responsible for maintaining common areas?',
                answer: "The HOA is generally responsible for maintaining common areas and shared facilities. Specific responsibilities are determined by the property's deed of division, applicable regulations, and relevant legislation.",
            },
            {
                question: 'Can an HOA manager coordinate repairs?',
                answer: 'Yes. When included in the agreed services, an HOA manager can coordinate repairs and communicate with contractors, maintenance companies, and suppliers.',
            },
        ],
    },
    {
        title: 'Working Together',
        startNumber: 11,
        questions: [
            {
                question: 'Can Beter VvE Beheer replace our current management company?',
                answer: 'It may be possible to transfer management to another company. We would be happy to review your current situation and discuss the available options and conditions.',
            },
            {
                question: 'How are HOA management fees determined?',
                answer: 'Fees depend on several factors, including the number of apartments, the scope of services, and the specific requirements of the association.',
            },
            {
                question: 'How can our HOA request a proposal?',
                answer: "You can contact us through our contact form. Ideally, include your HOA's name, the number of apartments, and the type of management support you require.",
            },
        ],
    },
];
</script>

<template>
    <Head :title="`${t('Frequently Asked Questions')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <p class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark sm:text-base">
                            {{ t('Frequently Asked Questions') }}
                        </p>
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            {{ t('Everything You Need to Know About HOA Management.') }}
                        </h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
                            {{ t("Do you have questions about managing your Homeowners' Association? Find answers to some of the most frequently asked questions below.") }}
                        </p>
                    </div>
                </div>
            </section>

            <section class="py-16 sm:py-20 lg:py-24">
                <div class="mx-auto flex w-full max-w-4xl flex-col gap-12 px-5 sm:px-8 lg:gap-14">
                    <section v-for="(section, sectionIndex) in sections" :key="section.title" :aria-labelledby="`faq-section-${sectionIndex}`">
                        <h2 :id="`faq-section-${sectionIndex}`" class="border-b border-slate-200 pb-4 text-xl font-bold leading-tight text-bborange sm:text-2xl">
                            {{ t(section.title) }}
                        </h2>
                        <div class="mt-2">
                            <div v-for="(item, questionIndex) in section.questions" :key="item.question" class="py-5">
                                <button
                                    :aria-controls="`faq-answer-${section.startNumber + questionIndex}`"
                                    :aria-expanded="openQuestion === section.startNumber + questionIndex"
                                    class="flex w-full cursor-pointer items-start justify-between gap-5 text-left text-base font-semibold sm:text-lg"
                                    type="button"
                                    @click="toggleQuestion(section.startNumber + questionIndex)"
                                >
                                    <span>{{ t(item.question) }}</span>
                                    <svg :class="['mt-1 h-5 w-5 shrink-0 text-bbcyansemidark transition-transform duration-300', { 'rotate-180': openQuestion === section.startNumber + questionIndex }]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="m5 7.5 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </button>
                                <Transition name="accordion">
                                    <div v-if="openQuestion === section.startNumber + questionIndex" :id="`faq-answer-${section.startNumber + questionIndex}`" class="accordion-content" role="region">
                                        <p class="mt-3 max-w-3xl pr-8 text-base leading-7 text-slate-700">{{ t(item.answer) }}</p>
                                    </div>
                                </Transition>
                            </div>
                        </div>
                    </section>
                </div>
            </section>

            <section class="relative isolate overflow-hidden bg-[#3b7372] py-16 text-white sm:py-20 lg:py-24">
                <img :src="'/images/bbvve_logo_symbol.png'" alt="" aria-hidden="true" class="pointer-events-none absolute -right-7 top-1/2 w-[32rem] -translate-y-1/2 opacity-[0.08] sm:w-[40rem] lg:w-[56rem]" />
                <div class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
                    <div class="max-w-3xl">
                        <h2 class="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">{{ t("Can't Find the Answer You're Looking For?") }}</h2>
                        <p class="mt-4 text-base leading-7 text-white">{{ t('We are happy to help. Get in touch with us and we will gladly answer your questions.') }}</p>
                    </div>
                    <a href="/contact" class="inline-flex min-h-12 shrink-0 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange">
                        <span class="flex items-center px-5 py-3">{{ t('Ask Us a Question') }}</span>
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

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
    display: grid;
    overflow: hidden;
    transition: grid-template-rows 300ms ease, opacity 300ms ease;
}

.accordion-enter-from,
.accordion-leave-to {
    grid-template-rows: 0fr;
    opacity: 0;
}

.accordion-enter-to,
.accordion-leave-from {
    grid-template-rows: 1fr;
    opacity: 1;
}

.accordion-content {
    min-height: 0;
    overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
    .accordion-enter-active,
    .accordion-leave-active {
        transition-duration: 0.01ms;
    }
}
</style>
