import React from "react";
import { Card, Avatar, Badge } from "../components/UI";
import { mockOffers } from "../data/mock";

export default function Ofertas() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Ofertas de crédito</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockOffers.map((of) => (
          <Card hover className="transition-all">
            <div className="flex items-start gap-4">
                <Avatar>{of.avatar}</Avatar>
                <div className="flex-1">
                <div className="flex items-center justify-between">
                    <div className="text-lg font-semibold">{of.lender}</div>
                    <Badge variant="purple">{of.tipo}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                    <div className="text-xs text-gray-500">Tasa</div>
                    <div className="font-bold">{of.tasa}% mensual</div>
                    </div>
                    <div>
                    <div className="text-xs text-gray-500">Rango</div>
                    <div className="font-bold">${of.min} - ${of.max}</div>
                    </div>
                    <div>
                    <div className="text-xs text-gray-500">Plazo</div>
                    <div className="font-bold">{of.plazo} meses</div>
                    </div>
                    <div>
                    <div className="text-xs text-gray-500">Reputación</div>
                    <div className="font-bold">{of.reputacion}⭐</div>
                    </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">{of.condiciones}</p>
                <div className="mt-4 flex gap-2">
                    <button className="px-3 py-2 text-sm border rounded-lg hover:bg-gray-50">Ver perfil</button>
                    <button className="px-3 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg">Proponer esta oferta</button>
                </div>
                </div>
            </div>
        </Card>

        ))}
      </div>
    </div>
  );
}
