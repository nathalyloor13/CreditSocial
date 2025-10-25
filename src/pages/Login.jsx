import React, { useState } from "react";
import { Users, Shield, TrendingUp } from "lucide-react";
import { DEMO_USER } from "../data/mock";

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const doLogin = () => {
    if (email === DEMO_USER.email && pass === DEMO_USER.password) onSuccess(DEMO_USER);
    else setErr("Credenciales inválidas. Usa: demo@credit.social / Demo123!");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-12 flex-col justify-between text-white">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center"><Users size={24} /></div>
            <div className="text-2xl font-bold">CreditSocial</div>
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight">Conecta con<br />oportunidades<br />de crédito</h1>
          <p className="text-xl text-white/90 mb-12">La red social que une solicitantes y otorgantes de crédito basándose en reputación y confianza.</p>
        </div>
        <div className="space-y-6">
          <div className="flex items-start gap-4"><div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"><Shield size={20}/></div><div><div className="font-semibold mb-1">100% Seguro</div><div className="text-sm text-white/80">Sistema de reputación verificado</div></div></div>
          <div className="flex items-start gap-4"><div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"><TrendingUp size={20}/></div><div><div className="font-semibold mb-1">Tasas competitivas</div><div className="text-sm text-white/80">Compara y elige la mejor opción</div></div></div>
          <div className="flex items-start gap-4"><div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"><Users size={20}/></div><div><div className="font-semibold mb-1">Comunidad activa</div><div className="text-sm text-white/80">+1,000 usuarios conectados</div></div></div>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Bienvenido</h2>
              <p className="text-gray-600">Ingresa a tu cuenta para continuar</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Correo electrónico</label>
                <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="demo@credit.social"
                       className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Contraseña</label>
                <input value={pass} onChange={e=>setPass(e.target.value)} type="password" placeholder="Demo123!"
                       className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                       onKeyDown={(e)=> e.key==='Enter' && doLogin()} />
              </div>
              {err && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{err}</div>}
              <button onClick={doLogin} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all">Iniciar sesión</button>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="text-xs text-blue-800 font-medium mb-2">🎨 Demo Visual</div>
              <div className="text-xs text-blue-700">Este es un prototipo sin backend. Usa las credenciales de arriba para explorar la interfaz.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
