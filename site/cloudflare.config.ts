import {defineConfig} from 'cf/config';

export default defineConfig({
  worker: {
    name: 'texops-site',
    compatibilityDate: '2026-03-17',
    workersDev: false,
    previewUrls: false,
    domains: ['texops.dev'],
    observability: {
      enabled: false,
    },
  },
});
