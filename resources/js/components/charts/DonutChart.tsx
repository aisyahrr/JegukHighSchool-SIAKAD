import { useEffect, useState } from "react";

export type DonutSegment = {
    label: string;
    value: number;
    color: string;
};

type DonutChartProps = {
    data: DonutSegment[];
    centerLabel?: string;
    centerValue?: string;
    emptyText?: string;
};

export function DonutChart({
    data,
    centerLabel = "Total",
    centerValue,
    emptyText = "Belum ada data.",
}: DonutChartProps) {
    const segments = (data ?? []).filter((s) => s.value > 0);
    const total = segments.reduce((sum, s) => sum + s.value, 0);

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(false);
        const frame = requestAnimationFrame(() => setMounted(true));
        return () => cancelAnimationFrame(frame);
    }, [total]);

    if (total <= 0) {
        return (
            <div className="grid h-48 place-items-center rounded-2xl bg-[#e8ecf2] text-xs text-[#64748B] shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
                {emptyText}
            </div>
        );
    }

    const size = 200;
    const stroke = 26;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const gap = segments.length > 1 ? 3 : 0;

    let running = 0;
    const arcs = segments.map((segment) => {
        const length = (segment.value / total) * circumference;
        const visible = Math.max(length - gap, 0.5);
        const arc = {
            ...segment,
            percent: Math.round((segment.value / total) * 100),
            dash: `${visible} ${circumference - visible}`,
            offset: running,
        };
        running += length;
        return arc;
    });

    return (
        <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
            <div className="relative mx-auto grid h-44 w-44 place-items-center">
                <svg viewBox={`0 0 ${size} ${size}`} className="h-44 w-44 -rotate-90">
                    {arcs.map((arc, index) => (
                        <circle
                            key={arc.label}
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            fill="none"
                            stroke={arc.color}
                            strokeWidth={stroke}
                            strokeLinecap="round"
                            strokeDashoffset={-arc.offset}
                            style={{
                                strokeDasharray: mounted
                                    ? arc.dash
                                    : `0 ${circumference}`,
                                transition: `stroke-dasharray 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${
                                    index * 120
                                }ms`,
                            }}
                        >
                            <title>{`${arc.label}: ${arc.value}`}</title>
                        </circle>
                    ))}
                </svg>
                <div className="chart-fade-up absolute flex flex-col items-center">
                    <span className="text-2xl font-black text-[#0f172a]">
                        {centerValue ?? total.toLocaleString("id-ID")}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        {centerLabel}
                    </span>
                </div>
            </div>

            <div className="w-full space-y-3">
                {arcs.map((arc) => (
                    <div key={arc.label}>
                        <div className="flex items-center gap-2 text-xs">
                            <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: arc.color }}
                            />
                            <span className="text-[#64748B]">{arc.label}</span>
                            <span className="ml-auto font-bold text-[#0f172a]">
                                {arc.value.toLocaleString("id-ID")}
                                <span className="ml-1 text-[10px] font-semibold text-[#94a3b8]">
                                    ({arc.percent}%)
                                </span>
                            </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#d5dce6]">
                            <div
                                className="h-full rounded-full transition-[width] duration-700 ease-out"
                                style={{
                                    width: mounted ? `${arc.percent}%` : "0%",
                                    backgroundColor: arc.color,
                                    transitionDelay: `${arc.percent > 0 ? 150 : 0}ms`,
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
