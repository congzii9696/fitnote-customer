// Original explanatory schematics. The coordinates only illustrate a contrast;
// they are never read as body measurements or used in recommendation scoring.
function Schematic({kind, variant}) {
  const line = {fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round'};
  const accent = {stroke: 'var(--primary)', strokeWidth: 4};
  if (kind === 'neck-length' || kind === 'neck-width') {
    const base = kind === 'neck-length' ? (variant === 0 ? 77 : 101) : 90;
    const half = kind === 'neck-width' ? (variant === 0 ? 10 : 20) : 13;
    return <g {...line}><circle cx="90" cy="33" r="22"/><path d={`M${90-half} 53 V${base} L42 ${base+19} L30 145 M${90+half} 53 V${base} L138 ${base+19} L150 145`}/><path {...accent} d={kind === 'neck-length' ? `M90 58 V${base-3}` : `M${90-half} 67 H${90+half}`}/></g>;
  }
  if (kind === 'shoulder-slope') {
    const outer = variant === 0 ? 98 : 73;
    return <g {...line}><circle cx="90" cy="28" r="19"/><path d={`M77 47 V66 L40 ${outer} L27 142 M103 47 V66 L140 ${outer} L153 142`}/><path {...accent} d={`M77 66 L40 ${outer} M103 66 L140 ${outer}`}/><path strokeDasharray="4 5" strokeWidth="1" d="M30 66 H150"/></g>;
  }
  if (kind === 'waist-curve') {
    const waist = [72, 61, 47][variant];
    return <g {...line}><path d={`M45 18 Q40 50 ${waist} 83 Q${waist} 101 42 142 M135 18 Q140 50 ${180-waist} 83 Q${180-waist} 101 138 142`}/><path {...accent} d={`M${waist} 83 H${180-waist}`}/><path strokeDasharray="4 5" strokeWidth="1" d="M28 83 H152"/></g>;
  }
  if (kind === 'width-balance') {
    const shoulder = [60, 50, 40][variant];
    const hip = [40, 50, 60][variant];
    return <g {...line}><circle cx="90" cy="22" r="15"/><path d={`M79 37 V47 L${90-shoulder} 62 L${90-hip} 128 M101 37 V47 L${90+shoulder} 62 L${90+hip} 128 M${90-hip} 128 H${90+hip}`}/><path {...accent} d={`M${90-shoulder} 62 H${90+shoulder} M${90-hip} 128 H${90+hip}`}/></g>;
  }
  if (kind === 'upper-profile') {
    const front = variant === 0 ? 140 : 112;
    return <g {...line}><path d="M91 15 Q118 18 106 39 L99 46 V61 M76 45 L67 66 Q51 99 64 145"/><path {...accent} d={`M99 61 Q${front} 80 109 113`}/><path d="M109 113 L103 145"/><path strokeDasharray="4 5" strokeWidth="1" d="M99 61 V145"/></g>;
  }
  if (kind === 'hip-profile') {
    const back = variant === 0 ? 37 : 64;
    return <g {...line}><path d="M75 18 L72 62 M110 18 Q119 65 111 91 L112 145"/><path {...accent} d={`M72 62 Q${back} 94 65 124`}/><path d="M65 124 L64 145"/></g>;
  }
  return null;
}

export function ObservationReference({question}) {
  const {diagram, compare} = question.observation;
  if (!diagram) return null;
  // Asymmetry is recorded in text, never represented as a third body standard.
  const entries = diagram === 'shoulder-slope' ? compare.slice(0, 2) : compare;
  return <figure className="my-5 rounded-xl border border-border bg-card p-4">
    <figcaption className="text-sm font-semibold">차이를 살펴보는 참고 그림<span className="sr-only">：{question.area}</span></figcaption>
    <div className={`mt-3 grid gap-3 ${entries.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
      {entries.map(([label], index) => <div key={label} className="rounded-lg bg-muted p-2 text-center">
        <svg viewBox="0 0 180 160" className="mx-auto h-28 w-full sm:h-36" aria-hidden="true" focusable="false"><Schematic kind={diagram} variant={index}/></svg>
        <p className="mt-1 text-xs font-medium sm:text-sm">{label}</p>
      </div>)}
    </div>
    <p className="mt-3 text-note">차이를 설명하려고 단순화한 그림이에요. 평균 체형이나 좋고 나쁨, 실제 측정 기준을 뜻하지 않아요.</p>
  </figure>;
}
