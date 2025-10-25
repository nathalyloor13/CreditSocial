import React, { useMemo } from "react";
import { Card, Avatar, Badge } from "../components/UI";
import { MapPin, X } from "lucide-react";
import { mockRequests } from "../data/mock";

export default function DetalleSolicitud({ id, onBack, onMatch }) {
  const data = useMemo(() => mockRequests.find(r => r.id === id), [id]);
  if (!data) return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="font-semibold">Solicitud no encontrada</div>
        <button className="p-2" onClick={onBack}><X /></button>
      </div>
    </Card>
  );
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm text-blue-600">← Volver</button>
      <Card>
        <div className="flex items-start gap-4">
          <Avatar size="lg">{data.avatar}</Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold">{data.owner}</div>
                <div className="text-sm text-gray-500 flex items-center gap-2"><MapPin size={14}/>{data.ciudad}</div>
              </div>
              <Badge variant="success">{data.estado}</Badge>
            </div>
            <div className="mt-4 grid md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
              <div><div className="text-xs text-gray-500">Monto</div><div className="font-bold text-lg">${data.monto.toLocaleString()}</div></div>
              <div><div className="text-xs text-gray-500">Plazo</div><div className="font-bold text-lg">{data.plazo} meses</div></div>
              <div><div className="text-xs text-gray-500">Tasa propuesta</div><div className="font-bold text-lg">{data.tasa_propuesta}%</div></div>
              <div><div className="text-xs text-gray-500">Reputación</div><div className="font-bold text-lg">{data.reputacion}⭐</div></div>
            </div>
            <div className="mt-4"><div className="font-semibold">Destino</div><div className="text-sm text-gray-700">{data.destino}</div></div>
            <div className="mt-3"><div className="font-semibold">Descripción</div><div className="text-sm text-gray-700">{data.descripcion}</div></div>
            <div className="mt-3"><div className="font-semibold">Garantía</div><div className="text-sm text-gray-700">{data.garantia}</div></div>
            <div className="mt-6 flex gap-2">
              <button className="px-4 py-2 border rounded-lg" onClick={onBack}>Cancelar</button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg" onClick={() => onMatch(data.id)}>Hacer match</button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
