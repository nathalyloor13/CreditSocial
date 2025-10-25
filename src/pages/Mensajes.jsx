import React, { useState } from "react";
import { Card, Avatar } from "../components/UI";
import { mockMessages } from "../data/mock";

export default function Mensajes() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(mockMessages);
  const send = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { id: m.length + 1, from: "Yo", fromAvatar: "CM", text: input, time: "Ahora", isMe: true }]);
    setInput("");
  };
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Avatar>AT</Avatar>
            <div>
              <div className="font-semibold">Chat con Ana Torres</div>
              <div className="text-xs text-gray-500">Conectada hace 5 min</div>
            </div>
          </div>
          <div className="h-96 overflow-y-auto space-y-3">
            {msgs.map((m) => (
              <div key={m.id} className={`max-w-[80%] ${m.isMe ? 'ml-auto bg-blue-50' : 'mr-auto bg-gray-50'} px-4 py-2 rounded-xl`}>
                <div className="text-sm">{m.text}</div>
                <div className="text-[10px] text-gray-500 mt-1">{m.time}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input value={input} onChange={(e)=>setInput(e.target.value)} className="flex-1 border rounded-lg px-3 py-2" placeholder="Escribe un mensaje..." />
            <button onClick={send} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">Enviar</button>
          </div>
        </Card>
      </div>
      <div className="space-y-3">
        <Card>
          <div className="font-semibold mb-2">Conversaciones</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"><Avatar size="sm">AT</Avatar><div className="text-sm"><div className="font-medium">Ana Torres</div><div className="text-xs text-gray-500">Último: 10:40 AM</div></div></div>
            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"><Avatar size="sm">LP</Avatar><div className="text-sm"><div className="font-medium">Luis Peña</div><div className="text-xs text-gray-500">Nuevo mensaje</div></div></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
