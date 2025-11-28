<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminRoutes
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
         if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // Check polymorphic userable_type
        if ($user->userable_type !== "App\Models\Admin") {
            return response()->json(['message' => 'Forbidden - Admins only'], 403);
        }

        return $next($request);
    }
}
