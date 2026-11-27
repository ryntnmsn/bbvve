<script setup>
import { Head } from '@inertiajs/vue3';
import Header from '../../Components/Public/Header.vue';
import Footer from '../../Components/Public/Footer.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();
</script>

<template>
    <Head :title="`${t('Privacy Policy')} · Beter VvE Beheer`" />

    <div class="min-h-screen bg-white text-bbcyandark">
        <Header />

        <main>
            <section class="bg-linear-to-r from-[#fdf9f1] via-[#f3fcf8] to-[#e8fffa] py-20 sm:py-24 lg:py-28">
                <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
                    <div class="max-w-3xl">
                        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{{ t('Privacy Policy') }}</h1>
                        <p class="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
                            {{ t('This policy explains how Beter VvE Beheer handles personal information when you use this website or contact us. Last updated: 25 November 2026.') }}
                        </p>
                    </div>
                </div>
            </section>

            <section class="py-14 sm:py-18 lg:py-20">
                <div class="mx-auto w-full max-w-4xl px-5 sm:px-8">
                    <div class="flex flex-col gap-10 text-base leading-7">
                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Who is responsible for your information?') }}</h2>
                            <p class="mt-3">{{ t('Beter VvE Beheer is responsible for the personal information described in this policy. For privacy questions or requests, please contact us through our') }} <a href="/contact" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange">{{ t('contact page') }}</a>.</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Information we collect') }}</h2>
                            <p class="mt-3">{{ t('When you send an inquiry using our contact form, we collect the information you provide: your name and email address, and optionally your phone number, HOA name, apartment count, the type of management support you need, and your message. We also record that you accepted the Privacy Policy.') }}</p>
                            <p class="mt-3">{{ t("The website uses a session cookie to support basic site functions, including form security and responses. When you dismiss the cookie information notice, we remember that choice in your browser's session storage for the current session. The site also loads the Rubik font from Google Fonts; your browser connects to Google's font service to retrieve it.") }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('How we use your information') }}</h2>
                            <p class="mt-3">{{ t("We use inquiry information to respond to you, understand your association's needs, and discuss or prepare a management proposal. We use session information to operate and protect the website.") }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Legal basis') }}</h2>
                            <p class="mt-3">{{ t('We process information in your inquiry to take steps at your request before entering into a possible agreement. We process technical session information where it is necessary to provide and secure the website.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Who can receive your information?') }}</h2>
                            <p class="mt-3">{{ t("Your inquiry is stored in our website database and may be accessed by authorized personnel who handle inquiries. Technical providers may process information when needed to host, secure, or operate the website. The site requests the Rubik font from Google Fonts, which may receive technical connection information such as your IP address. Please refer to") }} <a href="https://policies.google.com/privacy" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange" target="_blank" rel="noreferrer">{{ t("Google's Privacy Policy") }}</a> {{ t("for details about Google's processing.") }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('How long we keep information') }}</h2>
                            <p class="mt-3">{{ t('We keep inquiry information only for as long as needed to respond, follow up on the request, and meet applicable legal requirements. Session information is kept for the period needed to operate the session. The exact retention period for inquiries depends on the circumstances and any legal obligations.') }}</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Your privacy rights') }}</h2>
                            <p class="mt-3">{{ t('Depending on the circumstances, you may have the right to request access to, correction of, or deletion of your personal information, to restrict or object to its processing, or to request a copy in a portable format. To make a request, contact us through our') }} <a href="/contact" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange">{{ t('contact page') }}</a>. {{ t('You may also lodge a complaint with the') }} <a href="https://autoriteitpersoonsgegevens.nl/" class="font-semibold text-bbcyansemidark underline underline-offset-4 hover:text-bborange" target="_blank" rel="noreferrer">{{ t('Dutch Data Protection Authority (Autoriteit Persoonsgegevens)') }}</a>.</p>
                        </section>

                        <section>
                            <h2 class="text-xl font-bold text-bbcyandark sm:text-2xl">{{ t('Changes to this policy') }}</h2>
                            <p class="mt-3">{{ t('We may update this policy when our website or information practices change. The latest revision date is shown at the top of this page.') }}</p>
                        </section>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>
