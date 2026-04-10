import { DATA, sumField, pctChange } from '../data/cupos';

const basics     = DATA.filter(r => r.tipo === 'Básica');
const postbasicas = DATA.filter(r => r.tipo === 'Post-básica');

const t24 = sumField(DATA, 'c24');
const t25 = sumField(DATA, 'c25');
const b26 = sumField(basics, 'c26');
const pb26 = sumField(postbasicas.filter(r => r.c26 !== null), 'c26');
const t26 = b26 + pb26;

const eliminated = basics.filter(r => r.c26 === 0 && r.c25 > 0);
const postSinDatos = postbasicas.filter(r => r.c26 === null).length;

const Card = ({ label, value, sub, variant = 'default' }) => {
  const variants = {
    default: 'bg-white border-blue-100 text-blue-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    danger:  'bg-red-50  border-red-200  text-red-900',
    dark:    'bg-blue-700 border-blue-700 text-white',
  };
  const valColors = {
    default: 'text-blue-700',
    warning: 'text-amber-600',
    danger:  'text-red-600',
    dark:    'text-white',
  };
  const subColors = {
    default: 'text-blue-400',
    warning: 'text-amber-500',
    danger:  'text-red-400',
    dark:    'text-blue-200',
  };

  return (
    <div className={`rounded-2xl border p-5 shadow-sm flex flex-col gap-1 ${variants[variant]}`}>
      <div className={`text-xs font-bold uppercase tracking-widest ${variant === 'dark' ? 'text-blue-200' : 'text-slate-400'}`}>
        {label}
      </div>
      <div className={`text-4xl font-black tracking-tight ${valColors[variant]}`}>{value}</div>
      <div className={`text-xs font-medium leading-snug ${subColors[variant]}`}>{sub}</div>
    </div>
  );
};

export default function StatCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
      <Card
        label="Cupos 2024"
        value={t24}
        sub="Línea de referencia"
        variant="default"
      />
      <Card
        label="Cupos 2025"
        value={t25}
        sub={`${pctChange(t25, t24)}% vs 2024`}
        variant="warning"
      />
      <Card
        label="Cupos 2026"
        value={t26}
        sub={`${pctChange(t26, t25)}% vs 2025`}
        variant="danger"
      />
      <Card
        label="Básicas 2026"
        value={`${pctChange(b26, sumField(basics, 'c25'))}%`}
        sub={`${sumField(basics, 'c25')} → ${b26} vacantes básicas`}
        variant="danger"
      />
      <Card
        label="Especialidades eliminadas"
        value={eliminated.length}
        sub={eliminated.map(r => r.esp).join(' · ')}
        variant="danger"
      />
      <Card
        label="Post-básicas sin datos 2026"
        value={postSinDatos}
        sub={`de ${postbasicas.length} especialidades post-básicas`}
        variant="warning"
      />
      <Card
        label="Clínica Médica"
        value="25 → 12"
        sub="−52% en 3 años (2024→2026)"
        variant="warning"
      />
      <Card
        label="Financiamiento"
        value="100%"
        sub="Todos los cupos son nacionales"
        variant="dark"
      />
    </div>
  );
}
