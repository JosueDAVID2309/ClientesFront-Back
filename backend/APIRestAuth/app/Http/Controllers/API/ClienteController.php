<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Cliente;
use App\Http\Requests\StoreClienteRequest;
use App\Http\Requests\UpdateClienteRequest;

class ClienteController extends Controller
{
    /**
     * Muestra una lista de los clientes.
     */
    public function index()
    {
        $clientes = Cliente::all();
        return response()->json([
            'success' => true,
            'data' => $clientes
        ]);
    }

    /**
     * Crea un nuevo cliente en la base de datos.
     */
    public function store(StoreClienteRequest $request)
    {
        $validated = $request->validated();
        $cliente = Cliente::create($validated);
        return response()->json([
            'success' => true,
            'data' => $cliente
        ], 201);
    }

    /**
     * Muestra los detalles de un cliente específico.
     */
    public function show(string $id)
    {
        $cliente = Cliente::findorFail($id);
        return response()->json([
            'success' => true,
            'data' => $cliente
        ]);
    }

    /**
     * Actualiza la información de un cliente específico en la base de datos.
     */
    public function update(UpdateClienteRequest $request, string $id)
    {
        $cliente = Cliente::findorFail($id);
        $validated = $request->validated();
        $cliente->update($validated);
        return response()->json([
            'success' => true,
            'data' => $cliente
        ]);
    }

    /**
     * Elimina un cliente específico de la base de datos.
     */
    public function destroy(string $id)
    {
        Cliente::destroy($id);
        return response()->json([
            'success' => true,
            'message' => 'Cliente eliminado']);
    }
}
