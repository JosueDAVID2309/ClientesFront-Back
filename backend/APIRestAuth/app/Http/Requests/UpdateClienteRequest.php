<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Models\Cliente;

class UpdateClienteRequest extends FormRequest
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
    $clienteId = $this->route('id');

    return [
        'nombre' => 'sometimes|required|string|max:255',
        'apellido' => 'sometimes|required|string|max:255',
        'email' => ['sometimes', 'required', 'string', 'email', 'max:255', Rule::unique('clientes', 'email')->ignore($clienteId)],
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
