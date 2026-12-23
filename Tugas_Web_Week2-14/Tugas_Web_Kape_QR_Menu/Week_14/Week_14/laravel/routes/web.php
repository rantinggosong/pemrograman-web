<?php

use App\Http\Controllers\MenuController;
use App\Http\Controllers\ProgramController;
use Illuminate\Support\Facades\Route;

// Zero-DB Final UI (Week 14)
Route::view('/', 'menu.qr')->name('home');
Route::view('/menu', 'menu.qr')->name('menu.qr');
Route::view('/admin', 'admin.dashboard')->name('admin.dashboard');

// Legacy DB-backed CRUD Menu (preserved from Week 9-12)
Route::get('/legacy-menus', [MenuController::class, 'index'])->name('menu.index');

// Preserved Week 12 File Upload & CRUD Programs
Route::resource('programs', ProgramController::class)->only([
    'index',
    'store',
    'update',
    'destroy',
]);
