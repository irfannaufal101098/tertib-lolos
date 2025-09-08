import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    server: {
allowedHosts: [
      'tertiblolos.transmargajateng.co.id', // Tambahkan host yang diblokir
      'all', // Jika ingin mengizinkan semua host (gunakan dengan hati-hati)
    ],
    port: 5176, // Gantilah dengan port yang kamu inginkan
    host: '0.0.0.0'
  },
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.js',
                'resources/css/filament/admin/theme.css',
                'resources/css/filament/user/theme.css',
                'resources/css/filament/verificator/theme.css',
                `resources/css/filament/validator/theme.css`,
                `resources/css/filament/viewer/theme.css`
            ],
            refresh: true,
        }),
    ],
});
