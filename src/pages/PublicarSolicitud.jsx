import React, { useState } from "react";
import { Card } from "../components/UI";
import { appendRequest } from "../utils/storage";
import { DEMO_USER } from "../data/mock";

export default function PublicarSolicitud({ onBack }) {
  const [form, setForm] = useState({ destino: "", monto: "", plazo: "6", ciudad: "Guayaquil", descripcion: "" });
  const [saving, setSaving] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function onSubmit() {
    setSaving(true);
    const id = `RQ-${Math.floor(Math.random() * 9000) + 100}`;
    const newReq = {
      id,
      owner: DEMO_USER.name,
      avatar: DEMO_USER.avatar || "U",
      monto: Number(form.monto) || 0,
      plazo: Number(form.plazo) || 6,
      destino: form.destino,
      descripcion: form.descripcion,
      reputacion: 5.0,
      ciudad: form.ciudad,
      estado: "Activo",
      creditos: 0,
      tasa_propuesta: 2.5,
      garantia: "Sin garantía",
    };

    appendRequest(newReq);
    setSaving(false);
    onBack();
  }

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm text-blue-600">← Volver</button>
      <Card>
        <div className="text-xl font-bold mb-4">Publicar nueva solicitud</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Destino</label>
            <input name="destino" value={form.destino} onChange={onChange} className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="¿Para qué necesitas el crédito?" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Monto</label>
            <input name="monto" value={form.monto} onChange={onChange} type="number" className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="Ej: 2500" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Plazo (meses)</label>
            <select name="plazo" value={form.plazo} onChange={onChange} className="w-full border rounded-lg px-3 py-2 mt-1"><option>3</option><option>6</option><option>12</option><option>18</option><option>24</option></select>
          </div>
          <div>
            <label className="text-sm text-gray-600">Ciudad</label>
            <select name="ciudad" value={form.ciudad} onChange={onChange} className="w-full border rounded-lg px-3 py-2 mt-1"><option>Guayaquil</option><option>Quito</option><option>Cuenca</option></select>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600">Descripción</label>
            <textarea name="descripcion" value={form.descripcion} onChange={onChange} className="w-full border rounded-lg px-3 py-2 mt-1" rows={4} placeholder="Explica tu necesidad y cómo pagarás" />
          </div>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <button className="w-full sm:w-auto px-4 py-2 border rounded-lg" onClick={onBack}>Cancelar</button>
          <button className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg" onClick={onSubmit} disabled={saving}>{saving ? "Guardando..." : "Publicar"}</button>
        </div>
      </Card>
    </div>
  );
}
