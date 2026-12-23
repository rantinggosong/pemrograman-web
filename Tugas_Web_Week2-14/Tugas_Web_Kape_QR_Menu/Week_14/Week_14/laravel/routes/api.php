<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MenuApiController;
use App\Http\Controllers\Api\ProgramController;
use Illuminate\Support\Facades\Route;

// Week 11 Task 01: Public Login Endpoint untuk memperoleh JWT Token
Route::post('/login', [AuthController::class, 'login']);

// Week 10 (RESTful API CRUD) + Week 11 Task 02 (Protected Routes via JWT Middleware)
Route::middleware('jwt.auth')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/categories', [MenuApiController::class, 'categories']);
    Route::apiResource('menus', MenuApiController::class);

    // Week 11 & 12: Protected Program API endpoints
    Route::get('/programs', [ProgramController::class, 'index']);
    Route::post('/programs', [ProgramController::class, 'store']);
    Route::put('/programs/{id}', [ProgramController::class, 'update']);
    Route::delete('/programs/{id}', [ProgramController::class, 'destroy']);
});

// Week 14: pemesanan via QR meja
Route::prefix('meja')->controller(\App\Http\Controllers\Api\MejaController::class)->group(function () {
    Route::get('/menu', 'menu');
    Route::post('/menu', 'save');
    Route::put('/menu/{id}', 'save');
    Route::delete('/menu/{id}', 'delete');
    Route::get('/orders', 'orders');
    Route::post('/orders', 'order');
    Route::patch('/orders/{id}', 'done');
    Route::get('/info', 'info');
});
