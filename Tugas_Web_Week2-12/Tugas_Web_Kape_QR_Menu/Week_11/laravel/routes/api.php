<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MenuApiController;
use Illuminate\Support\Facades\Route;

// Week 11 Task 01: Public Login Endpoint untuk memperoleh JWT Token
Route::post('/login', [AuthController::class, 'login']);

// Week 10 (RESTful API CRUD) + Week 11 Task 02 (Protected Routes via JWT Middleware)
Route::middleware('jwt.auth')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/categories', [MenuApiController::class, 'categories']);
    Route::apiResource('menus', MenuApiController::class);
});
