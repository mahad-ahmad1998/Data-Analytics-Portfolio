'use client';
import React, { useEffect, useRef, useState } from 'react';

// Animated bar/line chart that draws itself on mount
export function HeroChart() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 60;
    const tick = () => {
      frame++;
      setProgress(Math.min(frame / total, 1));
      if (frame < total) requestAnimationFrame(tick);
    };
    const timeout = setTimeout(() => requestAnimationFrame(tick), 400);
    return () => clearTimeout(timeout);
  }, []);

  const bars = [
    { h: 65, color: '#3b82f6', label: 'Q1' },
    { h: 85, color: '#8b5cf6', label: 'Q2' },
    { h: 50, color: '#06b6d4', label: 'Q3' },
    { h: 95, color: '#10b981', label: 'Q4' },
    { h: 72, color: '#f59e0b', label: 'Q1' },
    { h: 88, color: '#ec4899', label: 'Q2' },
  ];

  const linePoints = [
    { x: 30, y: 75 }, { x: 80, y: 45 }, { x: 130, y: 60 },
    { x: 180, y: 30 }, { x: 230, y: 50 }, { x: 280, y: 20 },
  ];

  const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const p = ease(progress);

  return (
    <div className="relative w-full max-w-[340px] select-none" style={{ opacity: 0.85 }}>
      <svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Grid lines */}
        {[25, 50, 75, 100].map(y => (
          <line key={y} x1="15" y1={y} x2="305" y2={y} stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.5" />
        ))}

        {/* Bars */}
        {bars.map((bar, i) => {
          const bw = 28;
          const gap = 16;
          const x = 25 + i * (bw + gap);
          const animH = bar.h * p;
          return (
            <g key={i}>
              <rect
                x={x} y={110 - animH} width={bw} height={animH}
                rx="4" fill={bar.color} fillOpacity="0.25"
              />
              <rect
                x={x} y={110 - animH} width={bw} height={Math.min(animH, 6)}
                rx="3" fill={bar.color} fillOpacity="0.6"
              />
              <text x={x + bw / 2} y="125" textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity="0.25" fontFamily="monospace">
                {bar.label}
              </text>
            </g>
          );
        })}

        {/* Line chart overlay */}
        {progress > 0.1 && (
          <>
            <polyline
              points={linePoints.map((pt, i) => {
                const segProgress = Math.min(Math.max((p - i * 0.15) / 0.2, 0), 1);
                const prevPt = i > 0 ? linePoints[i - 1] : pt;
                const cx = prevPt.x + (pt.x - prevPt.x) * segProgress;
                const cy = prevPt.y + (pt.y - prevPt.y) * segProgress;
                return `${cx},${cy}`;
              }).join(' ')}
              stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeOpacity="0.6"
            />
            {linePoints.map((pt, i) => {
              const dotProgress = Math.min(Math.max((p - i * 0.12) / 0.15, 0), 1);
              if (dotProgress <= 0) return null;
              return (
                <circle key={i} cx={pt.x} cy={pt.y} r={3 * dotProgress} fill="#60a5fa" fillOpacity={0.8 * dotProgress} />
              );
            })}
          </>
        )}

        {/* Floating metric cards */}
        {p > 0.3 && (
          <g style={{ opacity: Math.min((p - 0.3) / 0.3, 1) }}>
            <rect x="200" y="5" width="110" height="32" rx="6" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.5" />
            <text x="210" y="18" fontSize="7" fill="currentColor" fillOpacity="0.3" fontFamily="sans-serif">Revenue</text>
            <text x="210" y="30" fontSize="12" fill="#10b981" fontFamily="sans-serif" fontWeight="600">$547K</text>
            <text x="268" y="30" fontSize="8" fill="#10b981" fontFamily="monospace">+25.8%</text>
          </g>
        )}
        {p > 0.5 && (
          <g style={{ opacity: Math.min((p - 0.5) / 0.3, 1) }}>
            <rect x="200" y="42" width="110" height="32" rx="6" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.5" />
            <text x="210" y="55" fontSize="7" fill="currentColor" fillOpacity="0.3" fontFamily="sans-serif">Pipeline</text>
            <text x="210" y="67" fontSize="12" fill="#3b82f6" fontFamily="sans-serif" fontWeight="600">$5.9B</text>
            <text x="262" y="67" fontSize="8" fill="#3b82f6" fontFamily="monospace">13.7K ops</text>
          </g>
        )}
      </svg>
    </div>
  );
}

// Interactive SQL Playground
const sampleQueries = [
  {
    label: 'Duplicate detection',
    query: `SELECT lead_id, email, company_name,
  COUNT(*) OVER (
    PARTITION BY LOWER(email),
                 LOWER(company_name)
  ) AS duplicate_count
FROM \`project.dataset.leads\`
WHERE created_date >= DATE_SUB(
  CURRENT_DATE(), INTERVAL 30 DAY)
HAVING duplicate_count > 1
ORDER BY duplicate_count DESC
LIMIT 10;`,
    result: [
      { lead_id: 'L-4821', email: 'j.smith@acme.com', company_name: 'Acme Corp', duplicate_count: 4 },
      { lead_id: 'L-5102', email: 'maria@globex.io', company_name: 'Globex Inc', duplicate_count: 3 },
      { lead_id: 'L-3847', email: 'chen.w@initech.com', company_name: 'Initech LLC', duplicate_count: 3 },
      { lead_id: 'L-6290', email: 'pat@umbrella.co', company_name: 'Umbrella Corp', duplicate_count: 2 },
      { lead_id: 'L-7134', email: 'alex@stark.ind', company_name: 'Stark Industries', duplicate_count: 2 },
    ],
  },
  {
    label: 'ASIN profitability',
    query: `SELECT asin, product_name,
  SUM(gross_revenue) AS revenue,
  SUM(net_profit) AS profit,
  ROUND(SUM(net_profit) /
    NULLIF(SUM(gross_revenue), 0)
    * 100, 1) AS margin_pct,
  SUM(units_sold) AS units
FROM \`project.dataset.mart_daily_sales\`
WHERE sale_date >= '2026-01-01'
GROUP BY 1, 2
ORDER BY profit DESC
LIMIT 6;`,
    result: [
      { asin: 'B0C8TZSD82', product_name: '28" Bendable Mount', revenue: '$89,244', profit: '$68,714', margin_pct: '77.0%', units: '9,840' },
      { asin: 'B08QCF J7JC', product_name: 'Auger Drill Bit Set', revenue: '$85,021', profit: '$69,127', margin_pct: '81.3%', units: '3,704' },
      { asin: 'B0DFHMBPN8', product_name: 'Sidewalk Chalk 160pc', revenue: '$78,460', profit: '$62,488', margin_pct: '79.6%', units: '2,952' },
      { asin: 'B0DQ23SSXZ', product_name: 'Star Pimple Patches', revenue: '$60,577', profit: '$48,459', margin_pct: '80.0%', units: '10,016' },
      { asin: 'B0G44X47QL', product_name: '50x50 Cucumber Trellis', revenue: '$28,908', profit: '$22,035', margin_pct: '76.2%', units: '1,160' },
    ],
  },
  {
    label: 'Revenue reconciliation',
    query: `SELECT month,
  settlement_revenue,
  order_revenue,
  ABS(settlement_revenue -
    order_revenue) AS discrepancy,
  ROUND(ABS(settlement_revenue -
    order_revenue) /
    NULLIF(settlement_revenue, 0)
    * 100, 2) AS pct_gap,
  CASE
    WHEN pct_gap > 1 THEN 'FLAGGED'
    ELSE 'RECONCILED'
  END AS status
FROM \`project.dataset.reconciliation\`
ORDER BY month DESC
LIMIT 6;`,
    result: [
      { month: '2026-03', settlement_revenue: '$184,210', order_revenue: '$184,762', discrepancy: '$552', pct_gap: '0.30%', status: 'RECONCILED' },
      { month: '2026-02', settlement_revenue: '$178,445', order_revenue: '$178,091', discrepancy: '$354', pct_gap: '0.20%', status: 'RECONCILED' },
      { month: '2026-01', settlement_revenue: '$184,501', order_revenue: '$183,877', discrepancy: '$624', pct_gap: '0.34%', status: 'RECONCILED' },
      { month: '2025-12', settlement_revenue: '$162,880', order_revenue: '$164,198', discrepancy: '$1,318', pct_gap: '0.81%', status: 'RECONCILED' },
      { month: '2025-11', settlement_revenue: '$155,730', order_revenue: '$159,411', discrepancy: '$3,681', pct_gap: '2.36%', status: 'FLAGGED' },
    ],
  },
];

export function SQLPlayground() {
  const [activeQuery, setActiveQuery] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const runQuery = (idx: number) => {
    setActiveQuery(idx);
    setShowResult(false);
    setIsRunning(true);
    setElapsed(0);

    const startTime = Date.now();
    const timer = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 50);

    setTimeout(() => {
      clearInterval(timer);
      setIsRunning(false);
      setShowResult(true);
      setElapsed(Math.floor(Math.random() * 300) + 120);
    }, Math.floor(Math.random() * 600) + 400);
  };

  const q = sampleQueries[activeQuery];
  const cols = q.result.length > 0 ? Object.keys(q.result[0]) : [];

  return (
    <div className="rounded-2xl border border-zinc-800/40 overflow-hidden" style={{ background: '#0a0a0d' }}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800/30" style={{ background: '#0d0d10' }}>
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[10px] font-mono text-zinc-600 ml-2">BigQuery Console</span>
        </div>
        <div className="flex items-center gap-1.5">
          {sampleQueries.map((sq, i) => (
            <button
              key={i}
              onClick={() => { setActiveQuery(i); setShowResult(false); }}
              className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all ${
                activeQuery === i ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-zinc-600 hover:text-zinc-400'
              }`}
            >
              {sq.label}
            </button>
          ))}
        </div>
      </div>

      {/* Query editor */}
      <div className="p-4 border-b border-zinc-800/30">
        <pre className="text-[11px] leading-[1.7] overflow-x-auto" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <code className="text-zinc-500">{q.query.replace(/\b(SELECT|FROM|WHERE|JOIN|LEFT|ON|GROUP BY|ORDER BY|AS|WITH|AND|OR|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION BY|INTERVAL|DATE_SUB|CURRENT_DATE|COUNT|SUM|ROUND|ABS|NULLIF|COALESCE|DESC|HAVING|LIMIT)\b/gi, match => `\x1b${match}\x1b`).split('\x1b').map((part, i) =>
            i % 2 === 1
              ? <span key={i} style={{ color: '#c084fc' }}>{part}</span>
              : part.includes("'") || part.includes('`')
                ? <span key={i}>{part.split(/(`[^`]*`|'[^']*')/g).map((seg, j) =>
                    seg.startsWith("'") || seg.startsWith('`')
                      ? <span key={j} style={{ color: '#34d399' }}>{seg}</span>
                      : /\b\d+\.?\d*\b/.test(seg)
                        ? <span key={j}>{seg.replace(/\b(\d+\.?\d*)\b/g, (m) => `\x02${m}\x02`).split('\x02').map((n, k) => k % 2 === 1 ? <span key={k} style={{ color: '#fb923c' }}>{n}</span> : n)}</span>
                        : seg
                  )}</span>
                : part
          )}</code>
        </pre>
      </div>

      {/* Run button */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/30" style={{ background: '#0d0d10' }}>
        <button
          onClick={() => runQuery(activeQuery)}
          disabled={isRunning}
          className={`px-4 py-1.5 rounded-lg text-[11px] font-medium transition-all inline-flex items-center gap-1.5 ${
            isRunning
              ? 'bg-zinc-800 text-zinc-500 cursor-wait'
              : 'bg-emerald-600/90 text-white hover:bg-emerald-500'
          }`}
        >
          {isRunning ? (
            <>
              <span className="w-3 h-3 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
              Running...
            </>
          ) : (
            <>▶ Run query</>
          )}
        </button>
        {showResult && (
          <span className="text-[10px] font-mono text-zinc-600">
            {q.result.length} rows · {elapsed}ms
          </span>
        )}
      </div>

      {/* Results */}
      {showResult && (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <thead>
              <tr className="border-b border-zinc-800/40">
                {cols.map(col => (
                  <th key={col} className="px-3 py-2 text-left font-medium text-zinc-500 whitespace-nowrap" style={{ background: '#0d0d10' }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.result.map((row, i) => (
                <tr key={i} className="border-b border-zinc-800/20 hover:bg-zinc-800/10 transition-colors">
                  {cols.map(col => {
                    const val = String((row as any)[col]);
                    const isNum = val.startsWith('$') || val.endsWith('%') || /^\d/.test(val);
                    const isFlagged = val === 'FLAGGED';
                    const isOk = val === 'RECONCILED';
                    return (
                      <td
                        key={col}
                        className={`px-3 py-2 whitespace-nowrap ${
                          isFlagged ? 'text-red-400' : isOk ? 'text-emerald-400' : isNum ? 'text-blue-300' : 'text-zinc-400'
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!showResult && !isRunning && (
        <div className="px-4 py-8 text-center">
          <p className="text-[11px] text-zinc-700">Click "Run query" to see results</p>
        </div>
      )}
    </div>
  );
}
