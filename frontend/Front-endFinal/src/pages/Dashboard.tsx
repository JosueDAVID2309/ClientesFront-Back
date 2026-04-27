import { DashCard } from "@/components/shared/DashCards"
import { useCardDashboard } from "@/hooks/useDashboard"
export function DashBoard(){
    const {totalClientes, ultimoCreado, ultimoEditado} = useCardDashboard();
    return(
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <DashCard title="Cantidad Total de Clientes" content={totalClientes} />
            <DashCard title="Ultimo Cliente Registrado" content={ultimoCreado?.nombre} info={ultimoCreado?.created_at} />
            <DashCard title="Ultimo Cliente Editado" content={ultimoEditado?.nombre} info={ultimoEditado?.updated_at} />
        </div>
    )
}