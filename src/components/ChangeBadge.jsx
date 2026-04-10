export default function ChangeBadge({ current, prev }) {
  if (current === null || prev === null) {
    return <span className="text-slate-400 text-xs">—</span>;
  }
  const diff = current - prev;
  if (diff === 0)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500">
        ={prev}
      </span>
    );
  if (diff > 0)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
        +{diff}
      </span>
    );
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-600">
      {diff}
    </span>
  );
}
