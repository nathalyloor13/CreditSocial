import React from "react";
import { Search, Settings, DollarSign, MessageCircle, Heart, Star, MapPin, Clock } from "lucide-react";
import { Avatar, Card, Badge } from "../components/UI";
import { mockRequests } from "../data/mock";

export default function Home({ onNav }) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="space-y-6">
        <Card>
          <div className="flex items-center gap-4 mb-6">
            <Avatar size="lg">CR</Avatar>
            <div>
              <div className="font-bold text-lg">Cristian Reyes</div>
              <div className="text-gray-600 text-sm">Otorgante Verificado</div>
              <div className="flex items-center gap-1 mt-1">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">4.8</span>
                <span className="text-xs text-gray-500">(24 reseñas)</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <button onClick={() => onNav("perfil")} className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">Ver mi perfil</button>
            <button onClick={() => onNav("publicar-solicitud")} className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium">Publicar solicitud</button>
          </div>
        </Card>

        <Card>
          <div className="font-semibold mb-4">Tu actividad</div>
          <div className="space-y-4">
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><DollarSign size={16} className="text-blue-600"/><span className="text-sm">Préstamos activos</span></div><span className="font-bold">3</span></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><MessageCircle size={16} className="text-green-600"/><span className="text-sm">Conversaciones</span></div><span className="font-bold">8</span></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Heart size={16} className="text-red-600"/><span className="text-sm">Guardados</span></div><span className="font-bold">12</span></div>
          </div>
        </Card>

        <Card>
          <div className="font-semibold mb-4">Tendencias del día</div>
          <div className="space-y-3 text-sm">
            <div><div className="font-medium">#MicroempresasEC</div><div className="text-xs text-gray-500">156 solicitudes</div></div>
            <div><div className="font-medium">#TasasBajas</div><div className="text-xs text-gray-500">89 ofertas</div></div>
            <div><div className="font-medium">#EmprendedoresGYE</div><div className="text-xs text-gray-500">203 usuarios</div></div>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input placeholder="Buscar solicitudes, otorgantes, montos..." className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" />
          </div>
          <button className="px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50"><Settings size={20} /></button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <Badge variant="info">Todas</Badge><Badge>Activas</Badge><Badge>Guayaquil</Badge><Badge>Menos de $5,000</Badge><Badge>Alta reputación</Badge>
        </div>

        {mockRequests.map((req) => (
          <Card key={req.id} hover>
            <div className="flex items-start gap-4">
              <Avatar size="md">{req.avatar}</Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-semibold">{req.owner}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={14} /> {req.ciudad} <span>•</span> <Clock size={14} /> Hace 2 horas
                    </div>
                  </div>
                  <Badge variant="success">{req.estado}</Badge>
                </div>

                <div className="mb-3">
                  <div className="font-medium mb-1">{req.destino}</div>
                  <div className="text-sm text-gray-600">{req.descripcion}</div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 p-4 bg-gray-50 rounded-lg">
                  <div><div className="text-xs text-gray-500">Monto</div><div className="font-bold text-lg">${req.monto.toLocaleString()}</div></div>
                  <div><div className="text-xs text-gray-500">Plazo</div><div className="font-bold text-lg">{req.plazo} meses</div></div>
                  <div><div className="text-xs text-gray-500">Tasa propuesta</div><div className="font-bold text-lg">{req.tasa_propuesta}%</div></div>
                  <div><div className="text-xs text-gray-500">Reputación</div><div className="flex items-center gap-1"><Star size={16} className="fill-yellow-400 text-yellow-400" /><span className="font-bold">{req.reputacion}</span></div></div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => onNav("detalle-solicitud", { id: req.id })} className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium">Ver detalles</button>
                  <button onClick={() => onNav("match", { requestId: req.id })} className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">Me interesa</button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Heart size={20} className="text-gray-400"/></button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
