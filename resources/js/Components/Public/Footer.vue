<script setup>
import CookieNotice from './CookieNotice.vue';
</script>

<template>
    <footer class="bg-bbcyansemidark text-white">
        <div class="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-8 sm:px-8 lg:pt-14 lg:pb-10">
            <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <div>
                    <a href="/" aria-label="Beter VvE Beheer home" class="inline-flex">
                        <img :src="'/images/bbvve-logo.png'" alt="Beter VvE Beheer" class="h-auto w-56 max-w-full" />
                    </a>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">Useful Links</h2>
                    <nav aria-label="Footer navigation" class="mt-4 flex flex-col items-start gap-3 text-sm text-white/80">
                        <a href="/" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Home</a>
                        <a href="/services" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Services</a>
                        <a href="/about" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">About</a>
                        <a href="/faq" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">FAQ</a>
                        <a href="/articles" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Articles</a>
                        <a href="/contact" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Contact</a>
                    </nav>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">Legals</h2>
                    <div class="mt-4 flex flex-col items-start gap-3 text-sm text-white/80">
                        <a href="/privacy-policy" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Privacy Policy</a>
                        <a href="/terms-and-conditions" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">Terms and Conditions</a>
                    </div>
                </div>

                <div>
                    <h2 class="text-sm font-semibold uppercase tracking-wide text-bborange">Get in Touch</h2>
                    <address class="mt-4 flex flex-col gap-3 text-sm not-italic leading-6 text-white/80">
                        <a href="tel:+31201234567" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">+31 (0)20 123 4567</a>
                        <a href="mailto:info@example.com" class="underline-offset-4 transition hover:text-white hover:underline hover:decoration-3 hover:decoration-bbcyan">info@example.com</a>
                        <p>123 Example Street<br />Amsterdam, Netherlands</p>
                    </address>
                </div>
            </div>

        </div>

        <div class="w-full border-t border-white/15 bg-[#2b6160]">
            <p class="mx-auto w-full max-w-[1440px] px-5 py-4 text-xs text-white/60 sm:px-8">
                © 2026 Beter VvE Beheer. All rights reserved.
            </p>
        </div>
    </footer>

    <CookieNotice />
</template>
