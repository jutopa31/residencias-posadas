import { DATA, sumField, pctChange } from '../data/cupos';

const basics     = DATA.filter(r => r.tipo === 'Básica');
const postbasicas = DATA.filter(r => r.tipo === 'Post-básica');

const years = [
  {
    label: '2024',
    total: sumField(DATA, 'c24'),
    prev: null,
    color: 'bg-blue-500',
    border: 'border-blue-500',
    text: 'text-blue-600',
  },
  {
    label: '2025',
    total: sumField(DATA, 'c25'),
    prev: sumField(DATA, 'c24'),
    color: 'bg-amber-400',
    border: 'border-amber-400',
    text: 'text-amber-600',
  },
  {
    label: '2026',
    total: sumField(basics, 'c26') + sumField(postbasicas.filter(r => r.c26 !== null), 'c26'),
    prev: sumField(DATA, 'c25'),
    color: 'bg-red-500',
    border: 'border-red-500',
    text: 'text-red-600',
    note: '*solo básicas + 2 post-básicas con datos',
  },
];

const maxTotal = Math.max(...years.map(y => y.total));

export default function OverviewChart() {
  return (
    <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-6 mb-6">
      <h3 className="text-sm font-bold text-slate-700 mb-1">Evolución total de cupos financiados por Nación</h3>
      <p className="text-xs text-slate-400 mb-6">Hospital Posadas · ciclos 2024 / 2025 / 2026</p>

      <div className="flex items-end justify-center gap-8 h-52">
        {years.map(y => {
          const pct = pctChange(y.total, y.prev);
          const barH = Math.round((y.total / maxTotal) * 160);
          return (
            <div key={y.label} className="flex flex-col items-center gap-2 flex-1 max-w-[120px]">
              {/* pct change */}
              <div className="h-6 flex items-center">
                {pct !== null && (
                  <span className={`text-sm font-extrabold ${parseFloat(pct) < 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {parseFloat(pct) > 0 ? '+' : ''}{pct}%
                  </span>
                )}
              </div>
              {/* bar */}
              <div className="w-full flex flex-col justify-end" style={{ height: '160px' }}>
                <div
                  className={`w-full rounded-t-xl ${y.color} flex items-end justify-center pb-2 transition-all`}
                  style={{ height: barH + 'px', minHeight: '32px' }}
                >
                  <span className="text-white text-xl font-black drop-shadow">{y.total}</span>
                </div>
              </div>
              {/* year label */}
              <span className={`text-sm font-bold ${y.text}`}>{y.label}</span>
              {y.note && <span className="text-[10px] text-slate-400 text-center leading-tight">{y.note}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
