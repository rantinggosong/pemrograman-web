<?php

use App\Http\Controllers\MenuController;
use App\Http\Controllers\ProgramController;
use Illuminate\Support\Facades\Route;

Route::get('/', [MenuController::class, 'index'])->name('menu.index');

Route::resource('programs', ProgramController::class)->only([
    'index',
    'store',
    'update',
    'destroy',
]);
