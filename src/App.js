import logo from './logo-AlexBox.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useEffect, useState } from 'react';

export default function App() {
  const [horaActual, setHoraActual] = useState("");

  useEffect(() => {
    const intervalo = setInterval(() => {
      const ahora = new Date();
      const formato = ahora.toLocaleString("es-MX", {
        dateStyle: "short",
        timeStyle: "medium",
      });
      setHoraActual(formato);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="h-screen w-full bg-gray-900 text-gray-200 flex flex-col p-4 font-mono">
      <header className="flex items-center p-3 border border-gray-600 rounded-lg mb-4">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            className="logo"
            style={{ width: "100px", height: "100px" }}
          />
          <span className="font-bold text-xl">Alex-Box</span>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <button className="px-3 py-1 border border-gray-500 rounded">
            Buscar…
          </button>

          <button className="px-3 py-1 border border-gray-500 rounded flex items-center gap-2">
            Nuevo mensaje
          </button>
        </div>
      </header>
      <table>
        <td className="col-md-3">
          <aside>
            <h2 className="font-bold mb-3 text-lg">Lista de conversaciones</h2>
            <ul className="space-y-2"></ul>
          </aside>
        </td>
        <td className="col-md-7">
          <main>
            <h2 className="font-bold mb-2 text-lg">Área de lectura / redacción</h2>
            <br/>
            <input
              className="w-full bg-gray-800 border border-gray-700 p-2 rounded mb-4"
              placeholder="Asunto del mensaje"
              style={{width: "800px"}}
            />
            <br/>
            <label className="text-sm opacity-70 text-rigth">{horaActual}</label>

            <p className="mt-4 mb-4 opacity-70">Cuerpo del mensaje</p>
            <textarea
              className="w-full bg-gray-800 border border-gray-700 p-2 rounded h-32"
              placeholder="Escribir respuesta"
              style={{width: "800px"}}
            />
            <br/>
            <button className="mt-4 px-4 py-2 border border-gray-500 rounded hover:bg-gray-700">
              Enviar
            </button>
          </main>
        </td>
      </table>
    </div>
  );
}
