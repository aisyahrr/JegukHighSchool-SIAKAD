
import { useId } from "react";

export type BarChartPoint = {
    label: string;
    value: number;
    hint?: string;
};

type BarChartProps = {
    data: BarChartPoint[];
    maxValue?: number;
    valueSuffix?: string;
    emptyText?: string;
};

export function BarChart({
    data,
    maxValue = 100,
    valueSuffix = "",
    emptyText = "Belum ada data untuk ditampilkan.",
}: BarChartProps) {
    const gradientId = useId().replace(/:/g, "");

    if (!data || data.length === 0) {
        return (
            <div className="grid h-48 place-items-center rounded-2xl bg-[#e8ecf2] text-xs text-[#64748B] shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
                {emptyText}
            </div>
        );
    }

    const width = 800;
    const height = 220;

    const padding = {
        top: 16,
        right: 20,
        bottom: 40,
        left: 40,
    };

    const plotW = width - padding.left - padding.right;
    const plotH = height - padding.top - padding.bottom;

    const safeMax = maxValue > 0 ? maxValue : 100;
    const gridValues = [0, 25, 50, 75, 100];

    const gap = Math.min(24, plotW / data.length * 0.25);
    const barWidth = Math.max(
        4,
        (plotW - gap * (data.length - 1)) / data.length,
    );

    const points = data.map((item, index) => {
        const x = padding.left + index * (barWidth + gap);
        const value = Math.max(0, Math.min(item.value, safeMax));
        const barHeight = (value / safeMax) * plotH;

        return {
            ...item,
            x,
            y: padding.top + plotH - barHeight,
            barHeight,
        };
    });

    return (
        <div className="w-full">
            <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Grafik perbandingan data"
                className="h-auto w-full"
            >
                <defs>
                    <linearGradient
                        id={`bar-grad-${gradientId}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                </defs>

                {/* Grid Lines */}
                {gridValues.map((g) => {
                    const y =
                        padding.top + plotH - (g / 100) * plotH;

                    return (
                        <g key={g}>
                            <line
                                x1={padding.left}
                                y1={y}
                                x2={width - padding.right}
                                y2={y}
                                stroke="#c8cfd8"
                                strokeWidth={1}
                                strokeDasharray="4 6"
                            />

                            <text
                                x={padding.left - 10}
                                y={y + 4}
                                textAnchor="end"
                                fontSize={10}
                                fontWeight={700}
                                fill="#94a3b8"
                            >
                                {g}
                            </text>
                        </g>
                    );
                })}

                {/* Bars */}
                {points.map((p, i) => (
                    <g key={`${p.label}-${i}`}>
                        <rect
                            x={p.x}
                            y={p.y}
                            width={barWidth}
                            height={p.barHeight}
                            rx={6}
                            fill={`url(#bar-grad-${gradientId})`}
                            className="chart-bar-grow"
                            style={{
                                transformOrigin: `${p.x + barWidth / 2}px ${padding.top + plotH}px`,
                                animationDelay: `${i * 80}ms`,
                            }}
                        />

                        <title>
                            {`${p.hint ?? p.label}: ${p.value}${valueSuffix}`}
                        </title>

                        {/* Value Label */}
                        <text
                            x={p.x + barWidth / 2}
                            y={Math.max(p.y - 8, 10)}
                            textAnchor="middle"
                            fontSize={11}
                            fontWeight={700}
                            fill="#475569"
                        >
                            {p.value}{valueSuffix}
                        </text>

                        {/* X Axis Label */}
                        <text
                            x={p.x + barWidth / 2}
                            y={height - 14}
                            textAnchor="middle"
                            fontSize={10}
                            fontWeight={700}
                            fill="#64748B"
                        >
                            {p.label}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
}
