import { useMemo, useState } from 'react';
import { formatINR, formatINRCompact, type YearGrowthRow } from '../utils/calculator';

interface GrowthLineChartProps {
  initialInvestment: number;
  years: YearGrowthRow[];
}

const CHART_W = 820;
const CHART_H = 310;
const PAD = { top: 24, right: 24, bottom: 38, left: 74 };

export function GrowthLineChart({ initialInvestment, years }: GrowthLineChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const points = useMemo(() => {
    const start = {
      year: 0,
      portfolio: initialInvestment,
      contributed: initialInvestment,
      initial: initialInvestment,
    };
    return [
      start,
      ...years.map((y) => ({
        year: y.year,
        portfolio: y.closingBalance,
        contributed: y.cumulativePrincipal,
        initial: initialInvestment,
      })),
    ];
  }, [initialInvestment, years]);

  const maxY = useMemo(() => {
    const rawMax = Math.max(
      1,
      ...points.map((p) => Math.max(p.portfolio, p.contributed, p.initial))
    );
    return rawMax * 1.1;
  }, [points]);

  const innerW = CHART_W - PAD.left - PAD.right;
  const innerH = CHART_H - PAD.top - PAD.bottom;

  const toX = (i: number) =>
    PAD.left + (points.length <= 1 ? 0 : (i / (points.length - 1)) * innerW);
  const toY = (val: number) => PAD.top + innerH - (val / maxY) * innerH;

  const portfolioPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.portfolio).toFixed(1)}`)
    .join(' ');
  const portfolioArea = `${portfolioPath} L ${toX(points.length - 1).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} L ${PAD.left.toFixed(1)} ${(PAD.top + innerH).toFixed(1)} Z`;

  const contributedPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.contributed).toFixed(1)}`)
    .join(' ');

  const initialY = toY(initialInvestment);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    val: maxY * t,
    y: toY(maxY * t),
  }));

  const xStep = Math.max(1, Math.ceil((points.length - 1) / 8));
  const activeIdx = hoveredIdx !== null && points[hoveredIdx] ? hoveredIdx : null;
  const activePoint = activeIdx !== null ? points[activeIdx] : null;
  const activeX = activeIdx !== null ? toX(activeIdx) : 0;

  return (
    <div className="relative w-full" data-testid="growth-line-chart">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-[#9EB2D4]">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-gradient-to-r from-[#2D72FF] to-[#8BE3FF]" />
          Projected Value
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t border-dashed border-[#8EA7D1]" />
          Contributed Capital
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t border-dotted border-[#5CCBFF]/70" />
          Initial Capital
        </span>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl border border-[#5B9BFF]/18 bg-[#030718]/90 p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive investment growth line chart comparing initial capital, contributed capital, and projected value"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="xdSapphireStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2D72FF" />
              <stop offset="65%" stopColor="#58C4FF" />
              <stop offset="100%" stopColor="#BDF0FF" />
            </linearGradient>
            <linearGradient id="xdSapphireArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2970FF" stopOpacity="0.38" />
              <stop offset="65%" stopColor="#1438C8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#030614" stopOpacity="0" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => (
            <g key={tick.val}>
              <line
                x1={PAD.left}
                y1={tick.y}
                x2={CHART_W - PAD.right}
                y2={tick.y}
                stroke="rgba(130,174,255,0.09)"
              />
              <text
                x={PAD.left - 10}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-[#758BB3] font-mono text-[11px]"
              >
                {formatINRCompact(tick.val)}
              </text>
            </g>
          ))}

          <line
            x1={PAD.left}
            y1={initialY}
            x2={CHART_W - PAD.right}
            y2={initialY}
            stroke="rgba(92,203,255,0.42)"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />

          <path d={portfolioArea} fill="url(#xdSapphireArea)" />
          <path
            d={contributedPath}
            fill="none"
            stroke="#8EA7D1"
            strokeWidth="1.6"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <path
            d={portfolioPath}
            fill="none"
            stroke="url(#xdSapphireStroke)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p, i) => {
            if (i !== 0 && i !== points.length - 1 && i % xStep !== 0) return null;
            return (
              <text
                key={p.year}
                x={toX(i)}
                y={CHART_H - 12}
                textAnchor="middle"
                className="fill-[#758BB3] font-mono text-[11px]"
              >
                {p.year === 0 ? 'Start' : `Y${p.year}`}
              </text>
            );
          })}

          {activePoint && activeIdx !== null && (
            <g>
              <line
                x1={activeX}
                y1={PAD.top}
                x2={activeX}
                y2={PAD.top + innerH}
                stroke="rgba(92,203,255,0.45)"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={toY(activePoint.contributed)}
                r="4"
                fill="#8EA7D1"
                stroke="#030614"
                strokeWidth="2"
              />
              <circle
                cx={activeX}
                cy={toY(activePoint.portfolio)}
                r="6"
                fill="#5CCBFF"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          )}

          {points.map((p, i) => {
            const colW = points.length <= 1 ? innerW : innerW / (points.length - 1);
            return (
              <rect
                key={`hit-${p.year}`}
                x={toX(i) - colW / 2}
                y={PAD.top}
                width={colW}
                height={innerH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredIdx(i)}
                onClick={() => setHoveredIdx(i)}
              />
            );
          })}
        </svg>

        {activePoint ? (
          <div
            className={`pointer-events-none absolute top-3 z-10 min-w-[196px] rounded-lg border border-[#5CCBFF]/40 bg-[#050B24]/95 p-3 shadow-2xl ${
              activeX > CHART_W * 0.56 ? 'left-3 sm:left-4' : 'right-3 sm:right-4'
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AD6FF]">
              {activePoint.year === 0 ? 'Initial Investment' : `Year ${activePoint.year}`}
            </div>
            <div className="mt-1.5 space-y-1 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#98ABC9]">Projected</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatINR(activePoint.portfolio)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#98ABC9]">Contributed</span>
                <span className="font-mono text-[#D6E4FF] tabular-nums">
                  {formatINR(activePoint.contributed)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-1">
                <span className="text-[#98ABC9]">Est. Growth</span>
                <span className="font-mono text-[#7AD6FF] tabular-nums">
                  {formatINR(activePoint.portfolio - activePoint.contributed)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-1 px-2 text-right text-[11px] text-[#758BB3]">
            Hover or tap any year to inspect exact values.
          </div>
        )}
      </div>
    </div>
  );
}
