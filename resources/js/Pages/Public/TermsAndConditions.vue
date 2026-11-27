<script setup>
import { Head } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();
</script>

<template>
    <Head :title="`${t('Terms and Conditions')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t('Terms and Conditions') }}</h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
                            {{ t('These terms apply to your use of the Beter VvE Beheer website. Last updated: 25 November 2026.') }}
                        </p>
                    </div>
                </div>
            </section>

            <section class="py-14 sm:py-18 lg:py-20">
                <div class="mx-auto w-full max-w-4xl px-5 sm:px-8">
                    <div class="flex flex-col gap-10 text-base leading-7">
                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Using this website') }}</h2>
                            <p class="mt-3">{{ t('You may use this website to learn about Beter VvE Beheer and its services, read published articles, and contact us. By using the website, you agree to use it lawfully and not to interfere with its operation or attempt to gain unauthorized access to it or its systems.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Website information') }}</h2>
                            <p class="mt-3">{{ t('We aim to keep the information on this website clear and up to date. The content is general information about our services and is not a service offer or a substitute for advice about your specific association. If you are considering our services, please contact us to discuss your requirements.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Service agreements') }}</h2>
                            <p class="mt-3">{{ t('Submitting a contact form or requesting a proposal does not by itself create a management agreement. If you engage Beter VvE Beheer, the specific scope of work, fees, duration, and other agreed terms will be set out separately in a written agreement between the parties.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Website content') }}</h2>
                            <p class="mt-3">{{ t('The text, design, logo, and other materials on this website are provided by Beter VvE Beheer or their respective rights holders. You may view and use them for personal, informational purposes. Please do not copy, republish, or commercially use website materials without permission from the relevant rights holder, unless applicable law allows it.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Links to other websites') }}</h2>
                            <p class="mt-3">{{ t('This website may link to external websites for convenience or additional information. Those websites are managed by others, and their content and privacy practices are governed by their own terms and policies.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Availability and changes') }}</h2>
                            <p class="mt-3">{{ t('We may update, change, suspend, or remove website content or features as the website develops. We aim to keep the website available, but cannot guarantee uninterrupted access at all times.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Questions') }}</h2>
                            <p class="mt-3">{{ t('If you have a question about these terms or our services, please contact us through our') }} <a href="/contact" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange">{{ t('contact page') }}</a>.</p>
                        </section>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
