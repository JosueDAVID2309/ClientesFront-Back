<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashBoardController extends Controller
{
    public function cardParameters()
    {
        $totalClientes = DB::table('clientes')->count();

        $ultimoCreado = DB::table('clientes')
            ->select('id', 'nombre', 'created_at')
            ->latest('created_at')
            ->first();

        $ultimoActualizado = DB::table('clientes')
            ->select('id', 'nombre', 'updated_at')
            ->latest('updated_at')
            ->first();

        return response()->json([
            'success' => true,
            'data' => [
                'totalClientes' => $totalClientes,
                'ultimoCreado'  => $ultimoCreado,
                'ultimoEditado' => $ultimoActualizado
            ]
        ]);
    }

    public function graficParameters()
    {
        $cliente_genero = DB::table('clientes')
            ->select('genero', DB::raw('count(*) as TotalClientes'))
            ->groupBy('genero')
            ->get()
            ->pluck('TotalClientes', 'genero');

        $cliente_tipo = DB::table('clientes')
            ->select('tipo', DB::raw('count(*) as TotalClientes'))
            ->groupBy('tipo')
            ->get()
            ->pluck('TotalClientes', 'tipo');

        return response()->json([
            'success' => true,
            'data' => [
                'clientes_genero' => $cliente_genero,
                'clientes_tipo' => $cliente_tipo
            ]
        ]);
    }
}
