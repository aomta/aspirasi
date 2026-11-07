#!/bin/sh
set -e

echo "==> Menyiapkan environment Laravel..."

# Cache config, routes, views untuk performa optimal di production
php artisan config:clear || true
php artisan storage:link || true

# Jalankan migrasi database otomatis ke Aiven jika terkoneksi
if [ -n "$DB_HOST" ]; then
    echo "==> Menjalankan migrasi database..."
    php artisan migrate --force || echo "Warning: Migrasi gagal, cek koneksi database."
fi

php artisan config:cache || true
php artisan route:cache || true
php artisan view:cache || true

echo "==> Memulai PHP-FPM..."
php-fpm -D

echo "==> Memulai Nginx..."
exec nginx -g "daemon off;"
