// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  experimental: {
    alwaysRunFetchOnKeyChange: true,
    appManifest: true,
    asyncContext: false,
    asyncEntry: false,
    externalVue: true,
    emitRouteChunkError: 'automatic',
    inlineRouteRules: false,
    restoreState: false,
    enforceModuleCompatibility: false,
    viewTransition: false,
  }
})
