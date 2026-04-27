<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use App\Models\Cliente;
use Illuminate\Validation\Rule;

class StoreClienteRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nombre' => 'required|string|max:255', 
            'apellido' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:clientes,email',
            'telefono' => 'nullable|string|max:20',
            'direccion' => 'nullable|string|max:255',
            'fecha_nacimiento' => 'nullable|date',
            'genero' => 'nullable|string|in:masculino,femenino,otro',
            'empresa' => ['nullable', 'string', Rule::in(Cliente::EMPRESAS)],
            'tipo' => 'nullable|string|in:regular,premium,vip',
            'estado' => 'sometimes|boolean', 
        ];
    }
}
