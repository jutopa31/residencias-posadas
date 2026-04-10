import { DATA, sumField, pctChange } from '../data/cupos';

const basics      = DATA.filter(r => r.tipo === 'Básica');
const postbasicas = DATA.filter(r => r.tipo === 'Post-básica');
const t25         = sumField(DATA, 'c25');
const b26         = sumField(basics, 'c26');
const pb26        = sumField(postbasicas.filter(r => r.c26 !== null), 'c26');
const t26         = b26 + pb26;
const eliminated  = basics.filter(r => r.c26 === 0 && r.c25 > 0);

export default function CrisisBanner() {
  return (
    <div className="flex gap-4 items-start bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
      <div className="text-2xl flex-shrink-0 mt-0.5">⚠️</div>
      <div>
        <p className="text-sm font-bold text-red-800 mb-1">
          Recorte histórico en el financiamiento nacional de residencias
        </p>
        <p className="text-sm text-red-700 leading-relaxed">
          Para el ciclo <strong>2026</strong>, el Ministerio de Salud de la Nación
          financiará solo <strong>{t26} cupos</strong> frente a los{' '}
          <strong>{t25} de 2025</strong> —{' '}
          una reducción del <strong>{Math.abs(pctChange(t26, t25))}%</strong> en un año.
          {eliminated.length > 0 && (
            <> Se eliminan por completo:{' '}
              <strong>{eliminated.map(r => r.esp).join(', ')}</strong>.
            </>
          )}{' '}
          La mayoría de post-básicas no tienen cupos oficiales asignados para 2026.
        </p>
      </div>
    </div>
  );
}
