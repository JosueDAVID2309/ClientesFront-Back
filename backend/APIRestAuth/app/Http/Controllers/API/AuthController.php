<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UpdatePasswordRequest;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(LoginRequest $request)
    {
        $validated = $request->validated();
        if (Auth::attempt($validated)) {
            $token = Auth::user()->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'El Usuario Inició Sesión Correctamente',
                'token' => $token,
                'user' => Auth::user(),
                'token_type' => 'Bearer',
            ]);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Credenciales Incorrectas',
            ], 401);
        }
    }

    public function register(RegisterRequest $request)
    {
        $validated = $request->validated();
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Registro Exitoso',
            'data' => $user,
        ], 201);
    }
    
    public function updatePassword(UpdatePasswordRequest $request)
    {
        $user = $request->user();

        $user->update([
            'password' => Hash::make($request->password),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Contraseña Actualizada Correctamente',
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'success' => true,
            'message' => 'El Usuario Cerró Sesión Correctamente',
        ]);
    }
}