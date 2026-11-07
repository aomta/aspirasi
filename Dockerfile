# Stage 1: Build Frontend Assets (Vite + React + Tailwind)
FROM node:22-alpine AS frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Application Server (PHP 8.4-FPM + Nginx)
FROM php:8.4-fpm-alpine

# Install dependencies sistem, Nginx, lib zip, gd, dll
RUN apk update && apk add --no-cache \
    nginx \
    curl \
    git \
    libzip-dev \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    oniguruma-dev \
    ca-certificates \
    icu-dev

# Install ekstensi PHP yang diperlukan Laravel & DomPDF
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
        pdo_mysql \
        bcmath \
        zip \
        gd \
        intl \
        opcache

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Salin source code
COPY . .

# Salin aset frontend hasil build dari Stage 1
COPY --from=frontend-builder /app/public/build /var/www/html/public/build

# Install dependensi PHP (production mode tanpa dev packages)
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Konfigurasi Nginx
COPY docker/nginx.conf /etc/nginx/http.d/default.conf

# Setup script entrypoint
COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

# Atur permission storage dan bootstrap/cache
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache \
    && chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache

EXPOSE 80

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
