<script setup>
import CookieNotice from './CookieNotice.vue';
import { useLocale } from '../../i18n';

const { t } = useLocale();
</script>

<template>
    <footer class="border-t-[3px] border-white bg-bbcyansemidark text-white">
        <div class="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-8 sm:px-8 lg:pt-14 lg:pb-10">
            <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <div>
                    <a href="/" :aria-label="t('Beter VvE Beheer home')" class="inline-flex">
                        <img :src="'/images/bbvve-logo.png'" :alt="t('Beter VvE Beheer')" class="h-auto w-56 max-w-full" />
                    </a>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">{{ t('Useful Links') }}</h2>
                    <nav :aria-label="t('Footer navigation')" class="mt-4 flex flex-col items-start gap-3 text-sm text-white/80">
                        <a href="/" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Home') }}</a>
                        <a href="/services" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Services') }}</a>
                        <a href="/about" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('About') }}</a>
                        <a href="/faq" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('FAQ') }}</a>
                        <a href="/articles" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Articles') }}</a>
                        <a href="/contact" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Contact') }}</a>
                    </nav>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">{{ t('Legals') }}</h2>
                    <div class="mt-4 flex flex-col items-start gap-3 text-sm text-white/80">
                        <a href="/privacy-policy" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Privacy Policy') }}</a>
                        <a href="/terms-and-conditions" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">{{ t('Terms and Conditions') }}</a>
                    </div>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">{{ t('Get in Touch') }}</h2>
                    <address class="mt-4 flex flex-col gap-3 text-sm not-italic leading-6 text-white/80">
                        <a href="tel:+31201234567" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">+31 (0)20 123 4567</a>
                        <a href="mailto:info@example.com" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">info@example.com</a>
                        <p>{{ t('123 Example Street') }}<br />{{ t('Amsterdam, Netherlands') }}</p>
                    </address>
                </div>
            </div>

        </div>

        <div class="w-full border-t border-white/15 bg-[#2b6160]">
            <p class="mx-auto w-full max-w-[1440px] px-5 py-4 text-xs text-white/60 sm:px-8">
                © 2026 Beter VvE Beheer. {{ t('All rights reserved.') }}
            </p>
        </div>
    </footer>

    <CookieNotice />
</template>
