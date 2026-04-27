<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class GoogleController extends Controller
{
    public function googleRedirect(){
        return Socialite::driver('google')->redirect();
    }

    public function googleAutenticate(){
        try{
            
            $googleUser = Socialite::driver('google')->stateless()->user();

            $user = User::where('email', $googleUser->getEmail())->first();

            if(!$user){
                $user = User::create([
                    'name' => $googleUser->getName(),
                    'email' => $googleUser->getEmail(),
                    'password' => bcrypt(Str::random(32))
                ]);
            }
            $token = $user->createToken('auth_token')->plainTextToken;
            
            return redirect("http://localhost:3000/auth/callback?token=$token");

        } catch (\Laravel\Socialite\Two\InvalidStateException $e) {

        return redirect("http://localhost:3000/login?error=oauth_state");

        } catch (\Exception $e) {

            return redirect("http://localhost:3000/login?error=server_error");

        }
    }
}
