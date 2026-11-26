<script setup>
import { Head } from "@inertiajs/vue3";
import Header from "../../Components/Public/Header.vue";
import Footer from "../../Components/Public/Footer.vue";

const services = [
    {
        number: "01",
        title: "Administrative Management",
        heading: "Organized Administration as a Strong Foundation.",
        description:
            "Proper administration ensures that important information, agreements, and decisions remain accessible and organized.",
        listHeading: "Our administrative services include:",
        items: [
            "Maintaining membership and property owner records.",
            "Managing and archiving HOA documents.",
            "Preparing and organizing General Meetings.",
            "Preparing and distributing meeting documents.",
            "Preparing and recording meeting minutes.",
            "Monitoring decisions and action points.",
        ],
    },
    {
        number: "02",
        title: "Financial Management",
        heading: "Financial Clarity and Control.",
        description:
            "A healthy financial position is essential for every HOA. We help your association manage income, expenses, and reserves in an organized and transparent way.",
        listHeading: "Our financial services include:",
        items: [
            "Preparing annual budgets.",
            "Managing service charges and HOA contributions.",
            "Processing incoming and outgoing invoices.",
            "Monitoring outstanding payments.",
            "Preparing financial reports and statements.",
            "Supporting annual financial reporting.",
        ],
    },
    {
        number: "03",
        title: "Technical Management",
        heading: "Proper Maintenance Starts With a Clear Plan.",
        description:
            "Your building is an important shared investment. Proper technical management helps preserve its quality and value over the long term.",
        listHeading: "Our technical services include:",
        items: [
            "Coordinating routine maintenance.",
            "Managing repairs and technical issues.",
            "Requesting and comparing contractor quotations.",
            "Communicating with contractors and suppliers.",
            "Monitoring completed maintenance work.",
            "Supporting long-term maintenance plans.",
        ],
    },
    {
        number: "04",
        title: "Board Support",
        heading: "A Dedicated Partner for Your HOA Board.",
        description:
            "Managing a Homeowners' Association requires time, knowledge, and organization. We support your board in carrying out its daily responsibilities.",
        listHeading: "Our board support services include:",
        items: [
            "Advising and assisting the HOA board.",
            "Preparing and supporting meetings.",
            "Monitoring agreements and decisions.",
            "Assisting with decision-making processes.",
            "Communicating with apartment owners.",
            "Coordinating activities and suppliers.",
        ],
    },
];
</script>

<template>
    <Head title="Our HOA Management Services · Better Beheer" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section
                class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28"
            >
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <p
                            class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark sm:text-base"
                        >
                            Our Services
                        </p>
                        <h1
                            class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                        >
                            Professional HOA Management, Tailored to Your
                            Association.
                        </h1>
                        <p
                            class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8"
                        >
                            From financial administration to technical
                            maintenance and board support, we help your
                            Homeowners' Association stay organized.
                        </p>
                        <a
                            href="/contact"
                            class="mt-7 inline-flex min-h-12 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                        >
                            <span class="flex items-center px-5 py-3"
                                >Discuss Your HOA With Us</span
                            >
                            <span
                                aria-hidden="true"
                                class="flex w-12 items-center justify-center bg-bbcyan"
                            >
                                <svg
                                    class="h-5 w-5 fill-white"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
                                    />
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            <section class="bg-white py-16 sm:py-20 lg:py-24">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="mx-auto max-w-4xl text-center">
                        <h2
                            class="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
                        >
                            One Management Partner for Your HOA.
                        </h2>
                        <p class="mt-5 text-base leading-7">
                            A Homeowners' Association has various
                            responsibilities. Administrative, financial, and
                            technical matters must work together to ensure
                            effective management.
                        </p>
                        <p class="mt-3 text-base leading-7">
                            Beter VvE Beheer provides support across different
                            areas, helping your board maintain better oversight
                            and ensuring owners know what to expect.
                        </p>
                    </div>
                </div>
            </section>

            <section
                aria-label="Management services"
                class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-16 sm:py-20 lg:py-24"
            >
                <div
                    class="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-5 sm:gap-10 sm:px-8 md:grid-cols-2"
                >
                    <article
                        v-for="service in services"
                        :key="service.number"
                        class="bg-linear-to-r from-bbcyan to-bborange p-px"
                    >
                        <div
                            class="grid h-full grid-cols-1 overflow-hidden bg-white"
                        >
                            <div
                                class="p-6 sm:p-10 lg:p-12"
                            >
                                <p
                                    class="text-sm font-bold uppercase tracking-wide text-bbcyansemidark"
                                >
                                    {{ service.title }}
                                    <span class="ml-2 text-bborange">{{
                                        service.number
                                    }}</span>
                                </p>
                                <h2
                                    class="mt-3 text-2xl font-bold leading-tight sm:text-3xl"
                                >
                                    {{ service.heading }}
                                </h2>
                                <p class="mt-4 text-base leading-7">
                                    {{ service.description }}
                                </p>
                            </div>
                            <div
                                class="bg-[#f7fcfa] p-6 !pt-0 sm:p-10 lg:p-12"
                            >
                                <h3 class="font-semibold">
                                    {{ service.listHeading }}
                                </h3>
                                <ul class="mt-5 flex flex-col gap-3">
                                    <li
                                        v-for="item in service.items"
                                        :key="item"
                                        class="flex items-start gap-3 text-sm leading-6 sm:text-base"
                                    >
                                        <svg
                                            class="mt-1 h-4 w-4 shrink-0 text-bbcyansemidark"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path
                                                d="m4 10 4 4 8-8"
                                                stroke="currentColor"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                        <span>{{ item }}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            <section class="relative isolate overflow-hidden bg-[#3b7372] py-16 text-white sm:py-20 lg:py-24">
                <img :src="'/images/bbvve_logo_symbol.png'" alt="" aria-hidden="true" class="pointer-events-none absolute -right-7 top-1/2 w-[32rem] -translate-y-1/2 opacity-[0.08] sm:w-[40rem] lg:w-[56rem]" />
                <div
                    class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between"
                >
                    <div class="max-w-3xl">
                        <h2
                            class="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
                        >
                            Looking for Professional Support for Your HOA?
                        </h2>
                        <p class="mt-4 text-base leading-7 text-white">
                            Every association has different requirements. We
                            would be happy to discuss which management services
                            are most suitable for your HOA.
                        </p>
                    </div>
                    <a
                        href="/contact"
                        class="inline-flex min-h-12 shrink-0 items-stretch bg-bborange text-sm font-semibold text-white transition hover:bg-bborange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bborange"
                    >
                        <span class="flex items-center px-5 py-3"
                            >Request a Free Proposal</span
                        >
                        <span
                            aria-hidden="true"
                            class="flex w-12 items-center justify-center bg-bbcyan"
                        >
                            <svg
                                class="h-5 w-5 fill-white"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    d="M3 21h18v-2H3v2Zm2-4h14V5H5v12Zm2-2V7h10v8H7Zm2-6h2v2H9V9Zm4 0h2v2h-2V9Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z"
                                />
                            </svg>
                        </span>
                    </a>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
