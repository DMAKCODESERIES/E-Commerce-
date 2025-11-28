<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function getAllUsers()
    {
        $allCustomers = User::where('userable_type', 'App\Models\Customer')->get();
        return response()->json($allCustomers, 200);
    }


    //////////Get a specific Customer
    public function getCustomer($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        // Ensure the user is a Customer
        if ($user->userable_type === "App\\Models\\Customer") {
            $customer = $user->userable;
            return response()->json(['customer' => $customer, 'user' => $user]);
        } else {
            return response()->json(['message' => 'This user is not a customer'], 403);
        }
    }

    ///Update  Customers
    public function updateCustomer(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user || $user->userable_type !== "App\\Models\\Customer") {
            return response()->json(['message' => 'Customer not found'], 404);
        }

        // Update User table fields
        $user->update([
            'name' => $request->name,
            'email' => $request->email,
        ]);

        return response()->json([
            'message' => 'Customer updated successfully',
            'user' => $user,
        ], 200);
    }


    ////delete a Customer
    public function deleteUser($id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found', $id], 404);
        }

        // Delete related  Customer from Customer Table
        if ($user->userable && $user->userable_type === "App\\Models\\Customer") {
            $user->userable->delete();
        }

        // // Delete the user itself
        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully'
        ]);
    }
}
