import { useState } from 'react';
import CrisisBanner from './components/CrisisBanner';
import StatCards from './components/StatCards';
import OverviewChart from './components/OverviewChart';
import DataTable from './components/DataTable';
import './index.css';

const TABS = [
  { id: 'recorte', label: '📉 Recorte de Cupos 2024–2026' },
  { id: 'info',    label: '📋 Información General' },
  { id: 'contacto',label: '📬 Contacto y Recursos' },
];

function TabRecorte() {
  return (
    <div>
      <CrisisBanner />

      {/* TABLE FIRST — lo más importante visible de entrada */}
      <div className="mb-6">
        <DataTable />
      </div>

      <p className="text-xs text-slate-400 text-center mb-6">
        * Cupos 2026 de post-básicas pendientes de asignación oficial en su mayoría
      </p>

      <StatCards />
      <OverviewChart />

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-slate-500 leading-relaxed">
        <strong className="text-slate-600">Fuente:</strong> Ministerio de Salud de la Nación —
        Cupos Básicas y Post-Básicas, Hospital Posadas (código N005) · Ciclos 2024, 2025 y 2026.
        El financiamiento corresponde íntegramente a partidas nacionales.
      </div>
    </div>
  );
}

function TabPlaceholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-slate-400">
      <div className="text-5xl mb-4">🚧</div>
      <p className="text-base font-semibold text-slate-500">{title}</p>
      <p className="text-sm mt-1">Sección en construcción</p>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('recorte');

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-slate-50">
      {/* HEADER */}
      <header className="bg-white border-b border-blue-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-3 py-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-xl flex-shrink-0">
              🏥
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-extrabold text-blue-900 leading-tight truncate">
                Hospital Nacional Prof. Alejandro Posadas
              </h1>
              <p className="text-xs text-slate-400 leading-tight">
                Residencias Médicas · Portal de información para residentes
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200 flex-shrink-0">
              N005 · El Palomar
            </span>
          </div>

          <nav className="flex gap-1 -mb-px overflow-x-auto">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors
                  ${tab === t.id
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-500 hover:text-blue-600 hover:border-blue-200'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {tab === 'recorte'  && <TabRecorte />}
        {tab === 'info'     && <TabPlaceholder title="Información general del programa de residencias" />}
        {tab === 'contacto' && <TabPlaceholder title="Contacto y recursos para residentes" />}
      </main>

      <footer className="border-t border-blue-100 py-5 text-center text-xs text-slate-400 bg-white mt-8">
        Portal de Residencias · Hospital Posadas · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
