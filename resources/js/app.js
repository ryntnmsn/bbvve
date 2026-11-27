import { createInertiaApp } from '@inertiajs/vue3';
import { createApp, h } from 'vue';
import { translate } from './i18n';

const pages = import.meta.glob('./Pages/**/*.vue', { eager: true });

createInertiaApp({
    title: (title) => title ? `${title} - Laravel` : 'Laravel',
    resolve: (name) => pages[`./Pages/${name}.vue`],
    setup({ el, App, props, plugin }) {
        createApp({ render: () => h(App, props) })
            .use(plugin)
            .provide('translate', translate)
            .mount(el);
    },
});
