<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Customer;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Register a new user (Admin or Customer)
     */
    public function register(Request $request)
    {
        // Validate request
        $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'regex:/^[A-Za-z][A-Za-z0-9 _-]*$/',
            ],
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'is_check' => 'accepted',
            'role' => 'required|in:admin,customer',
        ]);

        // Create role-specific model
        if ($request->role === 'admin') {
            $userable = Admin::create(['role' => 'admin']);
        } else {
            $userable = Customer::create(['address' => '', 'phone' => '']);
        }

        // Create user linked to role
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password), // Hash password
            'is_check' => 1,
            'userable_id' => $userable->id,
            'userable_type' => get_class($userable),
        ]);

        // Create Sanctum token
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
            'token' => $token,
            'role' => class_basename($user->userable_type),
            'details' => $user->userable,
        ]);
    }

    /**
     * Login user
     */
    public function login(Request $request)
    {
        // Validate request
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        // Find user by email
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid email or password'], 401);
        }

        // Create Sanctum token
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'User logged in successfully',
            'user' => $user,
            'token' => $token,
            'role' => class_basename($user->userable_type), // Admin or Customer
            'details' => $user->userable, // Admin or Customer model
        ]);
    }
}
