export default defineNuxtConfig({
    ssr: true,
    target: 'server',
    css: ['@/assets/grid.css'],
    app: {
        head: {
            htmlAttrs: {
                lang: 'de',
            },
        }
    },
    build: {
        extend(config, ctx) {
            if (ctx.isClient) {
                config.devtool = 'source-map'
            }
        }
    },
    vite: {
        build: {
            sourcemap: true
        },
        define: {
            global: 'window',
        },
    },
    compatibilityDate: '2024-04-03',
    devtools: { enabled: true },
    modules: ['@nuxt/image'],

    image: {
        dir: 'public',
    },
    nitro: {
        compressPublicAssets: true, // aktiv: Gzip statischer Dateien
        prerender: {
            crawlLinks: true
        },
        routeRules: {
            '/**': {
                // Kein manuelles Encoding setzen!
            }
        }
    }
})
