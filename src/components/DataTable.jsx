import { useState, useMemo } from 'react';
import { DATA, sumField } from '../data/cupos';
import ChangeBadge from './ChangeBadge';

const FILTERS = [
  { id: 'all',    label: 'Todas' },
  { id: 'basica', label: 'Básicas' },
  { id: 'post',   label: 'Post-básicas' },
  { id: 'cut',    label: 'Con recorte' },
  { id: 'elim',   label: 'Eliminadas 2026' },
];

export default function DataTable() {
  const [filter, setFilter] = useState('all');
  const [sort, setSort]     = useState('tipo');

  const rows = useMemo(() => {
    let r = DATA;
    if (filter === 'basica') r = r.filter(x => x.tipo === 'Básica');
    if (filter === 'post')   r = r.filter(x => x.tipo === 'Post-básica');
    if (filter === 'cut')    r = r.filter(x => (x.c26 !== null && x.c26 < x.c25) || x.c25 < x.c24);
    if (filter === 'elim')   r = r.filter(x => x.c26 === 0 || (x.c25 === 0 && x.c24 > 0));

    if (sort === 'tipo')    r = [...r].sort((a, b) => a.tipo.localeCompare(b.tipo) || a.esp.localeCompare(b.esp));
    if (sort === 'nombre')  r = [...r].sort((a, b) => a.esp.localeCompare(b.esp));
    if (sort === 'recorte') r = [...r].sort((a, b) => {
      const da = (a.c26 ?? a.c25) - a.c25;
      const db = (b.c26 ?? b.c25) - b.c25;
      return da - db;
    });
    return r;
  }, [filter, sort]);

  const showSections = sort === 'tipo' && filter === 'all';
  const basics    = rows.filter(r => r.tipo === 'Básica');
  const postbasicas = rows.filter(r => r.tipo === 'Post-básica');

  const totalC24 = sumField(rows, 'c24');
  const totalC25 = sumField(rows, 'c25');
  const totalC26 = sumField(rows.filter(r => r.c26 !== null), 'c26');

  const renderRow = (r) => {
    const isElim = r.c26 === 0;
    const hasCut = r.c26 !== null && r.c26 < r.c25;
    const rowCls = isElim
      ? 'bg-red-50 hover:bg-red-100'
      : hasCut
        ? 'bg-orange-50/50 hover:bg-orange-50'
        : 'hover:bg-blue-50/40';

    return (
      <tr key={r.esp} className={`${rowCls} transition-colors border-b border-slate-100`}>
        <td className="py-3 px-4 text-sm font-medium text-slate-800">
          {r.esp}
          {isElim && (
            <span className="ml-2 inline-block px-1.5 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded uppercase tracking-wide">
              Eliminada
            </span>
          )}
        </td>
        <td className="py-3 px-4">
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold
            ${r.tipo === 'Básica'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-violet-100 text-violet-700'}`}>
            {r.tipo}
          </span>
        </td>
        <td className="py-3 px-4 text-center text-sm font-mono font-semibold text-slate-700">
          {r.c24 || <span className="text-slate-300">—</span>}
        </td>
        <td className="py-3 px-4 text-center text-sm font-mono font-semibold text-slate-700">
          {r.c25 || <span className="text-slate-300">—</span>}
        </td>
        <td className="py-3 px-4 text-center text-sm font-mono font-semibold">
          {r.c26 === null
            ? <span className="text-slate-400 text-xs italic">Sin datos</span>
            : r.c26 === 0
              ? <span className="text-red-600 font-bold">✕ 0</span>
              : <span className="text-slate-700">{r.c26}</span>
          }
        </td>
        <td className="py-3 px-4 text-center">
          <ChangeBadge current={r.c25} prev={r.c24} />
        </td>
        <td className="py-3 px-4 text-center">
          <ChangeBadge current={r.c26} prev={r.c25} />
        </td>
      </tr>
    );
  };

  const SectionHeader = ({ label, count }) => (
    <tr className="bg-slate-100 border-y border-slate-200">
      <td colSpan={7} className="py-2 px-4 text-xs font-bold uppercase tracking-widest text-slate-500">
        {label} — {count} especialidades
      </td>
    </tr>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/60">
        <h2 className="text-base font-bold text-slate-800">Cupos por especialidad</h2>
        <div className="flex flex-wrap items-center gap-2">
          {/* Filters */}
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors
                  ${filter === f.id
                    ? f.id === 'elim' || f.id === 'cut'
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="tipo">Ordenar: por tipo</option>
            <option value="nombre">Ordenar: A–Z</option>
            <option value="recorte">Ordenar: mayor recorte</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-white">
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Especialidad</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Tipo</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">2024</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">2025</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">2026</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">Δ 24→25</th>
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">Δ 25→26</th>
            </tr>
          </thead>
          <tbody>
            {showSections ? (
              <>
                {basics.length > 0 && <><SectionHeader label="Básicas" count={basics.length} />{basics.map(renderRow)}</>}
                {postbasicas.length > 0 && <><SectionHeader label="Post-básicas" count={postbasicas.length} />{postbasicas.map(renderRow)}</>}
              </>
            ) : (
              rows.map(renderRow)
            )}
            {/* Totals */}
            <tr className="bg-blue-700 text-white font-bold border-t-2 border-blue-700">
              <td className="py-3 px-4 text-sm" colSpan={2}>
                TOTAL — {rows.length} especialidades
              </td>
              <td className="py-3 px-4 text-center text-sm font-mono">{totalC24}</td>
              <td className="py-3 px-4 text-center text-sm font-mono">{totalC25}</td>
              <td className="py-3 px-4 text-center text-sm font-mono">{totalC26}</td>
              <td className="py-3 px-4 text-center">
                <span className={`text-xs font-bold ${totalC25 < totalC24 ? 'text-red-200' : 'text-green-200'}`}>
                  {totalC25 - totalC24 > 0 ? '+' : ''}{totalC25 - totalC24}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                <span className={`text-xs font-bold ${totalC26 < totalC25 ? 'text-red-200' : 'text-green-200'}`}>
                  {totalC26 - totalC25 > 0 ? '+' : ''}{totalC26 - totalC25}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
