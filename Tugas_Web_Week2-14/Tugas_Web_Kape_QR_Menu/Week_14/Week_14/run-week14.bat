@echo off
cd /d "%~dp0laravel"
if not exist vendor call composer install
if not exist .env (copy .env.example .env & php artisan key:generate)
php artisan cache:clear file
start http://localhost:8000/kasir.html
php artisan serve --host=0.0.0.0 --port=8000
