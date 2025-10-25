import React, { useMemo } from "react";
import { StatCard, Card, Badge } from "../components/UI";
import { DollarSign, CheckCircle, Star, Clock } from "lucide-react";
import { mockRequests } from "../data/mock";
import { loadRequests } from "../utils/storage";

export default function PanelOtorgante() {
  const stored = loadRequests();

  const requests = useMemo(() => {
    if (stored && Array.isArray(stored) && stored.length) return [...stored, ...mockRequests];
    return mockRequests;
  }, [stored]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mi Panel</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Capital disponible" value="$20,000" />
        <StatCard icon={CheckCircle} label="Préstamos activos" value="3" trend="+1 este mes" />
        <StatCard icon={Star} label="Reputación" value="4.8" />
        <StatCard icon={Clock} label="Tiempo prom. respuesta" value="2.1 días" />
      </div>

      <Card>
        <div className="font-semibold mb-4">Resumen de solicitudes recientes</div>

        {/* Table visible on all sizes; responsive by allowing horizontal scroll and compact text on small screens */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm sm:text-sm text-xs">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="py-2">Solicitante</th>
                <th>Monto</th>
                <th>Plazo</th>
                <th>Ciudad</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-t align-top">
                  <td className="py-2 max-w-[160px] truncate">{r.owner}</td>
                  <td className="whitespace-nowrap">${r.monto.toLocaleString()}</td>
                  <td className="whitespace-nowrap">{r.plazo} m</td>
                  <td className="whitespace-nowrap">{r.ciudad}</td>
                  <td className="whitespace-nowrap"><Badge variant="success">{r.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
