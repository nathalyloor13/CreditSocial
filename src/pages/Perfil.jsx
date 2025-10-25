import React from "react";
import { Card, Avatar } from "../components/UI";
import { Star } from "lucide-react";

export default function Perfil({ user }) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card>
        <div className="flex flex-col items-center text-center">
          <Avatar size="xl">{user?.avatar || "CR"}</Avatar>
          <div className="mt-3 font-bold text-lg">{user?.name || "Cristian Reyes"}</div>
          <div className="text-sm text-gray-500">Otorgante verificado</div>
          <div className="flex items-center gap-1 mt-2">
            <Star size={16} className="fill-yellow-400 text-yellow-400" /><span className="font-semibold">4.8</span>
            <span className="text-xs text-gray-500">(24 reseñas)</span>
          </div>
        </div>
      </Card>
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <div className="font-semibold mb-2">Información</div>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div><div className="text-gray-500">Correo</div><div className="font-medium">{user?.email}</div></div>
            <div><div className="text-gray-500">Ciudad</div><div className="font-medium">Guayaquil</div></div>
            <div><div className="text-gray-500">Miembro desde</div><div className="font-medium">2025</div></div>
            <div><div className="text-gray-500">Preferencias</div><div className="font-medium">Microcréditos 1-12m</div></div>
          </div>
        </Card>
        <Card>
          <div className="font-semibold mb-2">Reseñas recientes</div>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-gray-50 rounded-lg">“Excelente comunicación y rapidez en el desembolso.” — Ana T.</div>
            <div className="p-3 bg-gray-50 rounded-lg">“Condiciones claras y justas.” — Luis P.</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
