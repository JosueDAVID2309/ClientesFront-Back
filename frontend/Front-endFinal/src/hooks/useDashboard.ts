import type {
  APIresponseCards,
  APIresponseGrafics
} from "@/types/dashboard";
import { getCardsParams, getGraficParams } from "@/api/dashboard.api";
import { useState, useEffect } from "react";
export function useCardDashboard() {
    const [cardsParams, setCardParams] = useState<APIresponseCards | null>(null);

    const fetchCards = async () => {
        await getCardsParams().then((data)=>{
            if (!data) {
            console.log("No se encontraron los datos");
            return;
        }
        setCardParams(data);
        })
    };

    useEffect(() => {
        fetchCards();
    }, []);

    return {
        totalClientes: cardsParams?.data.totalClientes ?? 0,
        ultimoCreado: cardsParams?.data.ultimoCreado,
        ultimoEditado: cardsParams?.data.ultimoEditado,
    };
}

export function useGraficDashboard(){
    const [graficParams, setGraficParams] = useState<APIresponseGrafics | null>(null);

    const fetchGrafics = async () => {
        await getGraficParams().then((data) => {
            if (!data) {
            console.log("No se encontraron los datos");
            return;
            }
            setGraficParams(data);
        })
    }

    useEffect(()=> {
        fetchGrafics();
    }, [])

    return{
        clientesGenero: graficParams?.data.clientesGenero,
        clientesTipo: graficParams?.data.clientesTipo
    }
}
