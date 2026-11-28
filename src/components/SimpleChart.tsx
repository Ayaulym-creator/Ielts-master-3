import React from 'react';
import { WritingChartData } from '../types/ielts';

interface SimpleChartProps {
  chart: WritingChartData;
}

export function SimpleChart({ chart }: SimpleChartProps) {
  const allValues = chart.series.flatMap((s) => s.values);
  const maxVal = Math.max(...allValues, 10);
  const yCeiling = Math.ceil(maxVal / 20) * 20;
  const ticks = [0, yCeiling * 0.25, yCeiling * 0.5, yCeiling * 0.75, yCeiling];

  const width = 560;
  const height = 240;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-[#0F172A]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{chart.title}</h4>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          {chart.series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={chart.title}
      >
        {/* Horizontal gridlines & Y ticks */}
        {ticks.map((t) => {
          const y = padTop + plotH - (t / yCeiling) * plotH;
          return (
            <g key={t}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth={1}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[10px] font-mono dark:fill-slate-400"
              >
                {Math.round(t)}
                {chart.unit}
              </text>
            </g>
          );
        })}

        {/* Bars or Lines */}
        {chart.kind === 'bar' &&
          chart.labels.map((label, groupIdx) => {
            const groupW = plotW / chart.labels.length;
            const barW = Math.min(24, (groupW * 0.72) / chart.series.length);
            const totalBarsW = barW * chart.series.length + (chart.series.length - 1) * 4;
            const groupStart = padLeft + groupIdx * groupW + (groupW - totalBarsW) / 2;

            return (
              <g key={label}>
                {chart.series.map((s, sIdx) => {
                  const val = s.values[groupIdx] ?? 0;
                  const barH = (val / yCeiling) * plotH;
                  const x = groupStart + sIdx * (barW + 4);
                  const y = padTop + plotH - barH;
                  return (
                    <g key={s.label}>
                      <rect x={x} y={y} width={barW} height={barH} rx={3} fill={s.color} />
                      <text
                        x={x + barW / 2}
                        y={y - 4}
                        textAnchor="middle"
                        className="fill-slate-600 text-[9px] font-mono dark:fill-slate-300"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text
                  x={padLeft + groupIdx * groupW + groupW / 2}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300"
                >
                  {label}
                </text>
              </g>
            );
          })}

        {chart.kind === 'line' && (
          <>
            {chart.labels.map((label, idx) => {
              const x =
                padLeft +
                (chart.labels.length === 1
                  ? plotW / 2
                  : (idx / (chart.labels.length - 1)) * plotW);
              return (
                <text
                  key={label}
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300"
                >
                  {label}
                </text>
              );
            })}
            {chart.series.map((s) => {
              const pts = s.values.map((val, idx) => {
                const x =
                  padLeft +
                  (chart.labels.length === 1
                    ? plotW / 2
                    : (idx / (chart.labels.length - 1)) * plotW);
                const y = padTop + plotH - (val / yCeiling) * plotH;
                return { x, y, val };
              });
              const pathD = pts
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                .join(' ');
              return (
                <g key={s.label}>
                  <path d={pathD} fill="none" stroke={s.color} strokeWidth={2.5} />
                  {pts.map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r={4} fill={s.color} />
                      <text
                        x={p.x}
                        y={p.y - 8}
                        textAnchor="middle"
                        className="fill-slate-600 text-[9px] font-mono dark:fill-slate-300"
                      >
                        {p.val}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
}
