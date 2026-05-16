<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;

// Product CRUD routes
Route::apiResource('products', ProductController::class);

// Health check endpoint
Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});
