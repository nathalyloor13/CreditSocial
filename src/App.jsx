import React, { useState } from "react";
import TopBar from "./components/TopBar";
import { Card } from "./components/UI";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Explorar from "./pages/Explorar";
import Ofertas from "./pages/Ofertas";
import Mensajes from "./pages/Mensajes";
import PanelOtorgante from "./pages/PanelOtorgante";
import Perfil from "./pages/Perfil";
import PublicarSolicitud from "./pages/PublicarSolicitud";
import DetalleSolicitud from "./pages/DetalleSolicitud";
import Match from "./pages/Match";
import { DEMO_USER } from "./data/mock";

export default function App() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState("login");
  const [navState, setNavState] = useState({});

  const onNav = (to, state = {}) => {
    setRoute(to);
    setNavState(state);
  };

  if (!user) return <Login onSuccess={(u)=>{ setUser(u); setRoute("home"); }} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar onNav={onNav} user={user} currentRoute={route} />
      <main className="max-w-7xl mx-auto px-6 py-6">
        {route === "home" && <Home onNav={onNav} />}
        {route === "explorar" && <Explorar onNav={onNav} />}
        {route === "ofertas" && <Ofertas />}
        {route === "mensajes" && <Mensajes />}
        {route === "panel-otorgante" && <PanelOtorgante />}
        {route === "perfil" && <Perfil user={user} />}
        {route === "publicar-solicitud" && <PublicarSolicitud onBack={() => onNav("home")} />}
        {route === "detalle-solicitud" && (
          <DetalleSolicitud id={navState.id} onBack={() => onNav("home")}
            onMatch={(id)=> onNav("match", { requestId: id })} />
        )}
        {route === "match" && <Match requestId={navState.requestId} onBack={() => onNav("home")} />}
      </main>
    </div>
  );
}
