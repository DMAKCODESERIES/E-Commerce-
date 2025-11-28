<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProductController;
use App\Http\Middleware\AdminRoutes;

////Auth Routes
Route::post('/auth/register', [UserController::class, 'register'])->name('createUser');
Route::post('/auth/login', [UserController::class, 'login'])->name('login');




////Admin Routes
//Get All Customers
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->get('/getAllUser', [AdminController::class, 'getAllUsers'])
    ->name('getAllUser');
///Get Customer By Id
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->delete('/deleteUser/{id}', [AdminController::class, 'deleteUser'])
    ->name('deleteUser');
///Update Customer
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->put('/updateCustomer/{id}', [AdminController::class, 'updateCustomer'])
    ->name('updateCustomer');
///Delete Customer
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->get('/getCustomer/{id}', [AdminController::class, 'getCustomer'])
    ->name('getCustomer');

///Product Routes

///Add Products 
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->post('/addProduct', [ProductController::class, 'index'])
    ->name('addProduct');

/////Get All products
Route::middleware(['auth:sanctum', AdminRoutes::class])
->get('/getAllProducts', [ProductController::class, 'getAllProducts'])
->name('getAllProducts');

/////Update Product
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->put('/updateProduct/{id}', [ProductController::class, 'updateProduct'])
    ->name('updateProduct');

/////Delete Product
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->delete('/deleteProduct/{id}', [ProductController::class, 'DeleteProduct'])
    ->name('deleteProduct');


/////get categories
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->get('/getCategories', [ProductController::class, 'getCategories'])
    ->name('getCategories');

///// Add new Tag
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->post('/addNewTag', [ProductController::class, 'addNewTag'])
    ->name('addNewTag');


///// Add lookups
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->post('/addLookup', [ProductController::class, 'addLookup'])
    ->name('addLookup');

/////Get All Tags
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->get('/getAllTags', [ProductController::class, 'getAllTags'])
    ->name('getAllTags');


/////Get A Product
Route::middleware(['auth:sanctum', AdminRoutes::class])
    ->get('/getProduct/{id}', [ProductController::class, 'getProduct'])
    ->name('getProduct');


