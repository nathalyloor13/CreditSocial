import React, { useState } from "react";
import { Users, Home, Compass, DollarSign, MessageCircle, BarChart3, Plus, Bell } from "lucide-react";
import { Avatar } from "./UI";
import { mockNotifications } from "../data/mock";

export default function TopBar({ onNav, user, currentRoute }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const navItems = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "explorar", label: "Explorar", icon: Compass },
    { id: "ofertas", label: "Ofertas", icon: DollarSign },
    { id: "mensajes", label: "Mensajes", icon: MessageCircle },
    { id: "panel-otorgante", label: "Mi Panel", icon: BarChart3 },
  ];
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNav("home")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Users className="text-white" size={20} />
            </div>
            <div className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CreditSocial
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNav(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentRoute === item.id ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNav("publicar-solicitud")}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow"
            >
              <Plus size={18} />
              <span className="text-sm font-medium">Publicar</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell size={20} className="text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                  <div className="p-4 border-b border-gray-200 font-semibold">Notificaciones</div>
                  <div className="max-h-96 overflow-y-auto">
                    {mockNotifications.map((n) => (
                      <div key={n.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${n.unread ? 'bg-blue-50' : ''}`}>
                        <div className="text-sm">{n.text}</div>
                        <div className="text-xs text-gray-500 mt-1">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => onNav("perfil")} className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-2 transition-colors">
              <Avatar size="sm">{user?.avatar}</Avatar>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
