<?php

use App\Http\Controllers\MenuController;
use Illuminate\Support\Facades\Route;

Route::get('/', [MenuController::class, 'index'])->name('menu.index');
Route::get('/menus/create', [MenuController::class, 'create'])->name('menu.create');
Route::post('/menus', [MenuController::class, 'store'])->name('menu.store');
Route::get('/menus/{id}/edit', [MenuController::class, 'edit'])->name('menu.edit');
Route::put('/menus/{id}', [MenuController::class, 'update'])->name('menu.update');
Route::delete('/menus/{id}', [MenuController::class, 'destroy'])->name('menu.destroy');
