import React from "react";
import { Card, Avatar, Badge } from "../components/UI";
import { mockOffers, mockRequests } from "../data/mock";

export default function Match({ requestId, onBack }) {
  const request = mockRequests.find(r => r.id === requestId);
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm text-blue-600">← Volver</button>
      <Card>
        <div className="font-semibold mb-1">Selecciona una oferta para</div>
        <div className="mb-4 text-gray-700">{request?.owner} — ${request?.monto.toLocaleString()} / {request?.plazo} meses</div>
        <div className="grid md:grid-cols-2 gap-4">
          {mockOffers.map(of => (
            <div key={of.id} className="p-4 border rounded-xl hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>{of.avatar}</Avatar>
                  <div>
                    <div className="font-semibold">{of.lender}</div>
                    <div className="text-xs text-gray-500">{of.tipo}</div>
                  </div>
                </div>
                <Badge variant="purple">{of.tasa}%</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 text-sm mt-3">
                <div><div className="text-gray-500 text-xs">Rango</div><div className="font-medium">${of.min}–${of.max}</div></div>
                <div><div className="text-gray-500 text-xs">Plazo</div><div className="font-medium">{of.plazo}m</div></div>
                <div><div className="text-gray-500 text-xs">Reputación</div><div className="font-medium">{of.reputacion}⭐</div></div>
              </div>
              <div className="mt-3 text-sm text-gray-600">{of.condiciones}</div>
              <div className="mt-4 flex gap-2">
                <button className="px-3 py-2 text-sm border rounded-lg">Ver perfil</button>
                <button className="px-3 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">Proponer esta oferta</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
