import { useMemo, useState } from 'react';
import { formatINR, formatINRCompact, type YearGrowthRow } from '../utils/calculator';

interface GrowthLineChartProps {
  initialInvestment: number;
  years: YearGrowthRow[];
}

const CHART_W = 820;
const CHART_H = 340;
const PAD = { top: 28, right: 28, bottom: 44, left: 78 };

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
      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A69EAB]">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-gradient-to-r from-[#C88A7E] to-[#A6AAC6]" />
          Estimated Portfolio Value
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t border-dashed border-[#A69EAB]" />
          Total Contributed Capital
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t border-dotted border-[#A6AAC6]/75" />
          Initial Capital
        </span>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0B080D] p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive investment growth line chart comparing initial capital, total contributions, and estimated portfolio value over time"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="xdGrowthStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C88A7E" />
              <stop offset="100%" stopColor="#A6AAC6" />
            </linearGradient>
            <linearGradient id="xdGrowthArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C88A7E" stopOpacity="0.34" />
              <stop offset="65%" stopColor="#8F6E86" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050406" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines + Y axis labels */}
          {yTicks.map((tick) => (
            <g key={tick.val}>
              <line
                x1={PAD.left}
                y1={tick.y}
                x2={CHART_W - PAD.right}
                y2={tick.y}
                stroke="rgba(235,226,236,0.06)"
              />
              <text
                x={PAD.left - 12}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-[#7B7382] text-[11px] font-mono"
              >
                {formatINRCompact(tick.val)}
              </text>
            </g>
          ))}

          {/* Initial Capital baseline */}
          <line
            x1={PAD.left}
            y1={initialY}
            x2={CHART_W - PAD.right}
            y2={initialY}
            stroke="rgba(166,170,198,0.45)"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />

          {/* Portfolio Value Area & Line */}
          <path d={portfolioArea} fill="url(#xdGrowthArea)" className="transition-all duration-300" />
          <path
            d={contributedPath}
            fill="none"
            stroke="#A69EAB"
            strokeWidth="1.75"
            strokeDasharray="5 5"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          <path
            d={portfolioPath}
            fill="none"
            stroke="url(#xdGrowthStroke)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* X-axis Year Labels */}
          {points.map((p, i) => {
            if (i !== 0 && i !== points.length - 1 && i % xStep !== 0) return null;
            return (
              <text
                key={p.year}
                x={toX(i)}
                y={CHART_H - 14}
                textAnchor="middle"
                className="fill-[#7B7382] text-[11px] font-mono"
              >
                {p.year === 0 ? 'Start' : `Y${p.year}`}
              </text>
            );
          })}

          {/* Hover vertical guideline + active nodes */}
          {activePoint && activeIdx !== null && (
            <g>
              <line
                x1={activeX}
                y1={PAD.top}
                x2={activeX}
                y2={PAD.top + innerH}
                stroke="rgba(200,138,126,0.4)"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={toY(activePoint.contributed)}
                r="4"
                fill="#A69EAB"
                stroke="#050406"
                strokeWidth="2"
              />
              <circle
                cx={activeX}
                cy={toY(activePoint.portfolio)}
                r="6"
                fill="#C88A7E"
                stroke="#F7F4F6"
                strokeWidth="2"
              />
            </g>
          )}

          {/* Invisible wide hit-columns for effortless hover / tap inspection */}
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

        {/* Accessible dynamic tooltip readout */}
        {activePoint ? (
          <div
            className={`pointer-events-none absolute top-4 z-10 min-w-[205px] rounded-xl border border-[#C88A7E]/40 bg-[#140F17]/95 p-3.5 shadow-2xl backdrop-blur-md ${
              activeX > CHART_W * 0.56 ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
            }`}
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C88A7E]">
              {activePoint.year === 0 ? 'Initial Investment' : `Year ${activePoint.year}`}
            </div>
            <div className="mt-2 space-y-1 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#A69EAB]">Estimated Value</span>
                <span className="font-mono font-semibold text-[#F7F4F6] tabular-nums">
                  {formatINR(activePoint.portfolio)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#A69EAB]">Contributed</span>
                <span className="font-mono text-[#DDD6DF] tabular-nums">
                  {formatINR(activePoint.contributed)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-1">
                <span className="text-[#A69EAB]">Est. Growth</span>
                <span className="font-mono text-[#E2AEA1] tabular-nums">
                  {formatINR(activePoint.portfolio - activePoint.contributed)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-1 px-2 text-right text-[11px] text-[#7B7382]">
            Hover or tap any year to inspect exact values.
          </div>
        )}
      </div>
    </div>
  );
}
