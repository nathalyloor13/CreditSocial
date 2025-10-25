import React from "react";
import { Users, DollarSign, CheckCircle, Clock, Plus } from "lucide-react";
import { Card, StatCard, Avatar, Badge } from "../components/UI";
import { mockRequests } from "../data/mock";

export default function Explorar({ onNav }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Explorar Solicitudes</h1>
          <p className="text-gray-600">Descubre oportunidades de inversión verificadas</p>
        </div>
        <button onClick={() => onNav("publicar-solicitud")} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
          <Plus size={20}/> Publicar solicitud
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Solicitudes activas" value="47" trend="+12% esta semana" />
        <StatCard icon={DollarSign} label="Monto promedio" value="$3,200" />
        <StatCard icon={CheckCircle} label="Tasa éxito" value="87%" trend="+5%" />
        <StatCard icon={Clock} label="Tiempo respuesta" value="2.3 días" />
      </div>

      <Card>
        <div className="grid md:grid-cols-4 gap-4">
          <div><label className="text-sm font-medium mb-2 block">Ciudad</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2"><option>Todas</option><option>Guayaquil</option><option>Quito</option><option>Cuenca</option></select></div>
          <div><label className="text-sm font-medium mb-2 block">Monto máximo</label>
            <input type="number" placeholder="$0 - $50,000" className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
          <div><label className="text-sm font-medium mb-2 block">Plazo</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2"><option>Cualquiera</option><option>1-6 meses</option><option>6-12 meses</option><option>12+ meses</option></select></div>
          <div><label className="text-sm font-medium mb-2 block">Reputación</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2"><option>Cualquiera</option><option>⭐ 4.5+</option><option>⭐ 4.0+</option></select></div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockRequests.map((req) => (
          <Card key={req.id} hover>
            <div className="flex items-start gap-3">
              <Avatar size="md">{req.avatar}</Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-semibold">{req.owner}</div>
                  <Badge variant="success">{req.estado}</Badge>
                </div>
                <div className="text-sm text-gray-600 mb-2">{req.destino}</div>
                <div className="flex items-center justify-between text-sm">
                  <div className="font-bold">${req.monto.toLocaleString()}</div>
                  <div className="text-gray-500">{req.plazo}m • {req.reputacion}⭐</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 px-3 py-2 text-sm border rounded-lg" onClick={() => onNav("detalle-solicitud", { id: req.id })}>Detalles</button>
                  <button className="flex-1 px-3 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg" onClick={() => onNav("match", { requestId: req.id })}>Me interesa</button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
