<?php

namespace Database\Factories;

use App\Models\Cliente;
use GuzzleHttp\Client;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Cliente>
 */
class ClienteFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $empresa = fake()->randomElement(Cliente::EMPRESAS);
        return [
            'nombre' => fake()->firstName(),
            'apellido' => fake()->lastName(),
            'email' => fake()->unique()->safeEmail(),
            'telefono' => fake()->phoneNumber(),
            'direccion' => fake()->address(),
            'fecha_nacimiento' => fake()->date('Y-m-d', '2000-01-01'),
            'genero' => fake()->randomElement(['masculino', 'femenino', 'otro']),
            'empresa' => $empresa,
            'tipo' => $empresa != null ? 'empresa' : fake()->randomElement(['regular', 'vip']),
            'estado' => fake()->boolean(80)
        ];
    }
}
