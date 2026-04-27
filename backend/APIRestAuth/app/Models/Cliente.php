<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Cliente extends Model
{
    public const EMPRESAS = [
        null,
        'Google',
        'Microsoft',
        'Apple',
        'Amazon',
        'Facebook',
        'IBM',
        'Oracle',
        'Intel',
        'Cisco',
        'HP'
    ];
    
    protected $fillable = [
        'nombre',
        'apellido',
        'email',
        'telefono',
        'direccion',
        'fecha_nacimiento',
        'genero',
        'empresa',
        'tipo',
        'estado',
    ];

    protected function fechaNacimiento(): \Illuminate\Database\Eloquent\Casts\Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('Y-m-d') : null);
    }
}
