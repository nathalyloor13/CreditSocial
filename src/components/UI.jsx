// src/components/UI.jsx
import React from "react";
import { TrendingUp } from "lucide-react";

export const Avatar = ({ children, size = "md" }) => {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-16 h-16 text-xl", xl: "w-24 h-24 text-3xl" };
  return (
    <div className={`${sizes[size]} rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-lg`}>
      {children}
    </div>
  );
};

export const Card = ({ children, className = "", hover = false }) => (
  <div className={`bg-white rounded-2xl shadow-md p-6 border border-gray-100 ${hover ? "hover:shadow-xl transition-shadow duration-300" : ""} ${className}`}>
    {children}
  </div>
);

export const Badge = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-gray-100 text-gray-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    info: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

export const StatCard = ({ icon: Icon, label, value, trend }) => {
  // (opcional) fallback para evitar null:
  const IconEl = Icon || TrendingUp;
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-gray-500 text-sm mb-1">{label}</div>
          <div className="text-2xl font-bold">{value}</div>
          {trend && (
            <div className="text-green-600 text-sm mt-1 flex items-center gap-1">
              <TrendingUp size={14} /> {trend}
            </div>
          )}
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <IconEl className="text-white" size={24} />
        </div>
      </div>
    </Card>
  );
};
