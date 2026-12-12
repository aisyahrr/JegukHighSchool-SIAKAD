import {
    Landmark,
    TrendingUp,
    Trophy,
    ShieldCheck,
    UserCheck,
    QrCode,
    Download,
    ScanQrCode,
    Printer,
    ChevronDown,
    Eye,
    FileText,
    X,
    ClipboardList,
} from "lucide-react";
import { toast } from "sonner";
import { useStudentReport, type ReportItem } from "@/hooks/siswa/useRaport";
import { CetakRaporFormat } from "@/components/siswa/CetakRaporFormat";

const semesterCode = (semester?: string | null) => {
    if (!semester) return "-";
    if (semester === "Ganjil") return "Gjl";
    if (semester === "Genap") return "Gnp";
    return semester.slice(0, 3);
};

const formatDate = (value?: string | null) => {
    if (!value) return "-";
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "-";

    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(date);
};

const statusLabel = (report?: ReportItem | null) => {
    if (!report) return "Belum Diterbitkan";
    if (report.status === "published") return "Terbit";
    if (report.status === "draft") return "Draft";
    return report.status;
};

function ReportDetailsTable({ report }: { report: ReportItem }) {
    if (report.details.length === 0) {
        return (
            <p className="rounded-2xl bg-[#e8ecf2] p-4 text-xs text-[#64748b] shadow-[inset_2px_2px_4px_#c8cfd8,inset_-2px_-2px_4px_#fff]">
                Belum ada rincian nilai mata pelajaran pada rapor ini.
            </p>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-separate border-spacing-y-2 text-left text-xs">
                <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-[#475569]">
                        <th className="px-4 py-1 font-bold">Mata Pelajaran</th>
                        <th className="px-4 py-1 font-bold">Guru Pengampu</th>
                        <th className="px-4 py-1 text-center font-bold">Nilai</th>
                        <th className="px-4 py-1 text-center font-bold">Predikat</th>
                        <th className="px-4 py-1 font-bold">Catatan</th>
                    </tr>
                </thead>
                <tbody>
                    {report.details.map((detail) => (
                        <tr
                            key={detail.id}
                            className="rounded-3xl bg-[#e8ecf2] p-4 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]"
                        >
                            <td className="rounded-l-2xl px-4 py-3 font-bold text-[#0f172a]">
                                {detail.subject}
                            </td>
                            <td className="px-4 py-3 text-[#475569]">
                                {detail.teacher}
                            </td>
                            <td className="px-4 py-3 text-center text-sm font-extrabold text-[#0f172a]">
                                {detail.score ?? "-"}
                            </td>
                            <td className="px-4 py-3 text-center">
                                <span className="inline-flex min-w-8 justify-center rounded-full bg-[#dbeafe] px-2 py-1 text-[10px] font-extrabold text-[#1d4ed8]">
                                    {detail.grade ?? "-"}
                                </span>
                            </td>
                            <td className="rounded-r-2xl px-4 py-3 text-[#64748b]">
                                {detail.description ?? "-"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function ReportPage() {
    const {
        student,
        reportCard,
        activeYearLabel,
        activeSemesterLabel,
        classSize,
        activeTab,
        setActiveTab,
        sortOrder,
        toggleSortOrder,
        reportHistory,
        isQrModalOpen,
        setIsQrModalOpen,
        previewReport,
        setPreviewReport,
        handlePrint,
    } = useStudentReport();

    return (
        <div className="space-y-7">
            {/* =========================================================
          HEADER PAGE & TAB TOGGLE
      ========================================================= */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                        <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                        <span>
                            Tahun Ajaran {activeYearLabel} • Semester{" "}
                            {activeSemesterLabel}
                        </span>
                    </div>

                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-4xl">
                        Rapor Digital
                    </h1>

                    <p className="mt-1 text-xs text-[#64748b]">
                        Buku Laporan Hasil Capaian Kompetensi Peserta Didik
                    </p>
                </div>

                {/* TAB TOGGLE: SEMESTER TERAKHIR / ARSIP */}
                <div className="flex w-fit items-center gap-1 rounded-full bg-[#e8ecf2] p-1.5 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
                    <button
                        type="button"
                        onClick={() => setActiveTab("current")}
                        className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                            activeTab === "current"
                                ? "bg-[#e8ecf2] text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff]"
                                : "text-[#475569] hover:text-[#0f172a]"
                        }`}
                    >
                        Semester Terakhir (Aktif)
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("archive")}
                        className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                            activeTab === "archive"
                                ? "bg-[#e8ecf2] text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff]"
                                : "text-[#475569] hover:text-[#0f172a]"
                        }`}
                    >
                        Arsip Kumulatif
                    </button>
                </div>
            </div>

            {/* =========================================================
          MAIN RAPOR CARD
      ========================================================= */}
            {!reportCard ? (
                <div className="relative overflow-hidden rounded-[34px] bg-[#e8ecf2] p-8 text-center shadow-[9px_9px_22px_#c8cfd8,-9px_-9px_22px_#fff] sm:p-12">
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#e8ecf2] text-[#475569] shadow-[inset_3px_3px_6px_#c8cfd8,inset_-3px_-3px_6px_#fff]">
                        <FileText size={28} />
                    </div>
                    <h2 className="mt-5 text-xl font-extrabold text-[#0f172a]">
                        Rapor Belum Tersedia
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#64748b]">
                        Rapor untuk tahun ajaran {activeYearLabel} semester{" "}
                        {activeSemesterLabel} belum diterbitkan. Silakan
                        hubungi wali kelas untuk informasi lebih lanjut.
                    </p>
                </div>
            ) : (
                <>
                    {/* UI Tampilan Normal */}
                    <div className="relative overflow-hidden rounded-[34px] bg-[#e8ecf2] p-6 shadow-[9px_9px_22px_#c8cfd8,-9px_-9px_22px_#fff] sm:p-9 print:hidden">
                    ...
                    {/* WATERMARK EMBOSS ORNAMENT */}
                    <div className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 rounded-full border-[32px] border-white/40" />

                    {/* 1. INSTITUTION & ACCREDITATION ROW */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e8ecf2] text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff]">
                                <Landmark size={22} />
                            </span>
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0f172a]">
                                    Kementerian Pendidikan & Kebudayaan
                                </span>
                                <h2 className="text-lg font-extrabold text-[#0f172a]">
                                    Jeguk High School
                                </h2>
                            </div>
                        </div>

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#e8ecf2] px-4 py-2 text-[11px] font-bold text-[#0f172a] shadow-[inset_2px_2px_4px_#c8cfd8,inset_-2px_-2px_4px_#fff]">
                            <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                            {statusLabel(reportCard)} •{" "}
                            {reportCard.academic_year ?? activeYearLabel}
                        </span>
                    </div>

                    {/* 2. FOUR SUMMARY METRICS GRID */}
                    <div className="relative z-10 mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1fr_1.1fr]">
                        {/* PROFILE SUMMARY */}
                        <div className="flex items-center gap-4 rounded-3xl bg-[#e8ecf2] p-4 shadow-[4px_4px_9px_#c8cfd8,-4px_-4px_9px_#fff]">
                            <div className="relative shrink-0">
                                {student.avatar ? (
                                    <img
                                        src={student.avatar}
                                        alt={student.name}
                                        className="h-16 w-16 rounded-2xl object-cover shadow-[2px_2px_6px_#c8cfd8]"
                                    />
                                ) : (
                                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#dbeafe] text-xl font-extrabold text-[#1d4ed8] shadow-[2px_2px_6px_#c8cfd8]">
                                        {student.name.charAt(0)}
                                    </span>
                                )}
                                <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-[#2563eb] text-white shadow-[3px_3px_6px_#c8cfd8,-3px_-3px_6px_#ffffff]">
                                    <UserCheck size={11} />
                                </span>
                            </div>
                            <div className="min-w-0">
                                <span className="block text-[10px] font-bold tracking-wider text-[#475569]">
                                    SISWA TERDAFTAR
                                </span>
                                <h3 className="truncate text-base font-extrabold text-[#0f172a]">
                                    {student.name}
                                </h3>
                                <p className="mt-0.5 text-[11px] text-[#475569]">
                                    NISN:{" "}
                                    <span className="font-semibold text-[#0f172a]">
                                        {student.nisn}
                                    </span>{" "}
                                    • {student.className}
                                </p>
                            </div>
                        </div>

                        {/* RATA-RATA */}
                        <div className="flex flex-col justify-between rounded-3xl bg-[#e8ecf2] p-4 shadow-[4px_4px_9px_#c8cfd8,-4px_-4px_9px_#fff]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    Rata-rata Rapor
                                </span>
                                <TrendingUp
                                    size={15}
                                    className="text-[#0f172a]"
                                />
                            </div>
                            <div className="mt-2">
                                <strong className="text-3xl font-extrabold text-[#0f172a]">
                                    {student.gpa ?? "-"}
                                    {student.gpa !== null && (
                                        <small className="text-xs font-normal text-[#475569]">
                                            {" "}
                                            /100
                                        </small>
                                    )}
                                </strong>
                                <span className="mt-0.5 block text-[11px] font-semibold text-[#475569]">
                                    Semester {reportCard.semester ?? "-"}
                                </span>
                            </div>
                        </div>

                        {/* PERINGKAT KELAS */}
                        <div className="flex flex-col justify-between rounded-3xl bg-[#e8ecf2] p-4 shadow-[4px_4px_9px_#c8cfd8,-4px_-4px_9px_#fff]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    Peringkat Kelas
                                </span>
                                <Trophy size={15} className="text-[#0f172a]" />
                            </div>
                            <div className="mt-2">
                                <strong className="text-3xl font-extrabold text-[#0f172a]">
                                    {student.rank ? `#${student.rank}` : "-"}
                                    {classSize > 0 && (
                                        <small className="text-xs font-medium text-[#475569]">
                                            {" "}
                                            dari {classSize} Siswa
                                        </small>
                                    )}
                                </strong>
                                <span className="mt-0.5 block text-[11px] text-[#64748b]">
                                    Kelas {reportCard.class_name ?? student.className}
                                </span>
                            </div>
                        </div>

                        {/* STATUS RAPOR */}
                        <div className="flex flex-col justify-between rounded-3xl bg-[#e8ecf2] p-4 shadow-[4px_4px_9px_#c8cfd8,-4px_-4px_9px_#fff]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    Status Rapor
                                </span>
                                <ShieldCheck
                                    size={15}
                                    className="text-[#0f172a]"
                                />
                            </div>
                            <div className="mt-2">
                                <strong className="text-sm font-extrabold text-[#0f172a]">
                                    {statusLabel(reportCard)}
                                </strong>
                                <span className="mt-0.5 block text-[11px] font-medium text-[#64748b]">
                                    Diterbitkan{" "}
                                    {formatDate(reportCard.published_at)}
                                </span>
                                <span className="block text-[10px] text-[#475569]">
                                    Kehadiran:{" "}
                                    {student.attendance !== null
                                        ? `${student.attendance}%`
                                        : "-"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* 3. WALI KELAS & DOCUMENT INFO BAR */}
                    <div className="relative z-10 mt-5 flex flex-col gap-4 rounded-3xl bg-[#e8ecf2] p-4 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff] sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#e8ecf2] text-[#0f172a] shadow-[2px_2px_5px_#c8cfd8,-2px_-2px_5px_#fff]">
                                <UserCheck size={18} />
                            </span>
                            <div>
                                <span className="text-[10px] font-bold text-[#475569]">
                                    Wali Kelas Pengampu
                                </span>
                                <strong className="block text-xs font-extrabold text-[#0f172a]">
                                    {student.homeroomTeacher}
                                </strong>
                                <small className="text-[10px] text-[#64748b]">
                                    {reportCard.class_name ??
                                        student.className}{" "}
                                    • {reportCard.academic_year ?? activeYearLabel}
                                </small>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 sm:text-right">
                            <div>
                                <span className="block text-[10px] font-bold text-[#475569]">
                                    Catatan Wali Kelas
                                </span>
                                <span className="block max-w-xs text-[11px] font-semibold text-[#0f172a] sm:ml-auto">
                                    {reportCard.notes ?? "-"}
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsQrModalOpen(true)}
                                className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#e8ecf2] text-[#0f172a] shadow-[2px_2px_5px_#c8cfd8,-2px_-2px_5px_#fff] transition hover:text-[#2563eb]"
                            >
                                <QrCode size={20} />
                            </button>
                        </div>
                    </div>

                    {/* 4. ACTIONS ROW */}
                    <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handlePrint}
                            className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-xs font-bold text-white shadow-[4px_4px_10px_#c8cfd8,-4px_-4px_10px_#fff] transition hover:bg-[#1d4ed8] hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <Download size={14} />
                            Unduh / Cetak Rapor
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsQrModalOpen(true)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#e8ecf2] px-6 py-3 text-xs font-bold text-[#0f172a] shadow-[4px_4px_10px_#c8cfd8,-4px_-4px_10px_#fff] transition hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <ScanQrCode size={15} />
                            Verifikasi Dokumen Rapor
                        </button>

                        <button
                            type="button"
                            onClick={handlePrint}
                            aria-label="Cetak Rapor"
                            className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-[#e8ecf2] text-[#0f172a] shadow-[4px_4px_9px_#c8cfd8,-4px_-4px_9px_#fff] transition hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <Printer size={16} />
                        </button>
                    </div>

                    {/* 5. SUBJECT DETAILS */}
                    <div className="relative z-10 mt-7">
                        <div className="mb-3 flex items-center gap-2">
                            <ClipboardList
                                size={16}
                                className="text-[#0f172a]"
                            />
                            <h2 className="text-sm font-extrabold text-[#0f172a]">
                                Rincian Nilai Mata Pelajaran
                            </h2>
                        </div>

                        <ReportDetailsTable report={reportCard} />
                    </div>

                    {/* 6. ATTENDANCE & NOTES */}
                    <div className="relative z-10 mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-3xl bg-[#e8ecf2] p-4 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                                Rekap Kehadiran
                            </span>
                            <div className="mt-2 grid grid-cols-4 gap-2 text-center">
                                {[
                                    ["Hadir", `${student.attendance ?? "-"}%`],
                                    ["Sakit", reportCard.sick_count],
                                    ["Izin", reportCard.permission_count],
                                    ["Alpa", reportCard.absent_count],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <strong className="block text-sm font-extrabold text-[#0f172a]">
                                            {value}
                                        </strong>
                                        <span className="text-[10px] text-[#64748b]">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-[#e8ecf2] p-4 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                                Catatan Perkembangan
                            </span>
                            <p className="mt-2 text-[11px] leading-relaxed text-[#475569]">
                                {reportCard.notes ??
                                    "Belum ada catatan dari wali kelas."}
                            </p>
                        </div>
                    </div>
                </div>
                {/* Format Khusus Cetak */}
                <CetakRaporFormat report={reportCard} student={student} />
                </>
            )}

            {/* =========================================================
          RIWAYAT / ARSIP RAPOR
      ========================================================= */}
            <div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-[#0f172a]">
                            {activeTab === "archive"
                                ? "Arsip Kumulatif Rapor"
                                : "Riwayat Rapor Semester Sebelumnya"}
                        </h2>
                        <p className="text-xs text-[#475569]">
                            {activeTab === "archive"
                                ? "Seluruh rapor yang telah diterbitkan, termasuk semester aktif"
                                : "Arsip digital transkrip nilai per semester yang telah disahkan"}
                        </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[#475569]">
                        <span>Urutkan:</span>
                        <button
                            type="button"
                            onClick={toggleSortOrder}
                            className="inline-flex items-center gap-1 font-bold text-[#0f172a]"
                        >
                            {sortOrder === "desc" ? "Terbaru" : "Terlama"}{" "}
                            <ChevronDown
                                size={14}
                                className={`transition-transform ${sortOrder === "asc" ? "rotate-180" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="mt-4 space-y-3.5">
                    {reportHistory.length === 0 ? (
                        <div className="rounded-[28px] bg-[#e8ecf2] px-6 py-8 text-center text-xs text-[#64748b] shadow-[5px_5px_13px_#c8cfd8,-5px_-5px_13px_#fff]">
                            {activeTab === "archive"
                                ? "Belum ada rapor yang diterbitkan."
                                : "Belum ada rapor semester sebelumnya."}
                        </div>
                    ) : (
                        reportHistory.map((report) => (
                            <div
                                key={report.id}
                                className="flex flex-col gap-4 rounded-full bg-[#e8ecf2] px-5 py-3.5 shadow-[5px_5px_13px_#c8cfd8,-5px_-5px_13px_#fff] transition hover:-translate-y-0.5 lg:flex-row lg:items-center lg:justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e8ecf2] text-center shadow-[inset_2px_2px_4px_#c8cfd8,inset_-2px_-2px_4px_#fff]">
                                        <div>
                                            <span className="block text-[8px] font-bold text-[#475569]">
                                                SMT
                                            </span>
                                            <strong className="block text-sm font-extrabold text-[#0f172a]">
                                                {semesterCode(report.semester)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-sm font-bold text-[#0f172a]">
                                                Semester{" "}
                                                {report.semester ?? "-"}
                                            </h3>
                                            <span className="rounded-full bg-[#e8ecf2] px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#0f172a]">
                                                {statusLabel(report)}
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-[11px] text-[#64748b]">
                                            {report.academic_year ?? "-"} •{" "}
                                            {report.class_name ??
                                                student.className}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                                    <div className="text-left sm:text-right">
                                        <span className="block text-[9px] font-semibold uppercase text-[#475569]">
                                            Rata-rata
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#0f172a]">
                                            {report.gpa ?? "-"}
                                        </strong>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <span className="block text-[9px] font-semibold uppercase text-[#475569]">
                                            Peringkat
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#0f172a]">
                                            {report.rank
                                                ? `#${report.rank}`
                                                : "-"}
                                            {classSize > 0 && (
                                                <small className="text-[10px] font-normal text-[#475569]">
                                                    {" "}
                                                    dari {classSize}
                                                </small>
                                            )}
                                        </strong>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <span className="block text-[9px] font-semibold uppercase text-[#475569]">
                                            Kehadiran
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#0f172a]">
                                            {report.attendance !== null
                                                ? `${report.attendance}%`
                                                : "-"}
                                        </strong>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setPreviewReport(report)}
                                        className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ecf2] px-4 py-2 text-xs font-bold text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff] transition hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        <Eye size={13} />
                                        Lihat Rapor
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            toast.info(
                                                `Mengunduh berkas transkrip semester ${report.semester}...`,
                                            )
                                        }
                                        aria-label="Unduh Berkas"
                                        className="grid h-9 w-9 place-items-center rounded-full bg-[#e8ecf2] text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff] transition hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        <FileText size={14} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* =========================================================
          MODAL 1: VERIFIKASI DOKUMEN
      ========================================================= */}
            {isQrModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
                    <div className="max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto rounded-[32px] bg-[#e8ecf2] p-6 text-center shadow-2xl">
                        <div className="flex items-center justify-between border-b border-[#d5dce6] pb-3">
                            <span className="text-[11px] font-bold text-[#475569]">
                                Verifikasi Dokumen Rapor
                            </span>
                            <button
                                type="button"
                                onClick={() => setIsQrModalOpen(false)}
                                className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#64748b] shadow-[2px_2px_5px_#c8cfd8,-2px_-2px_5px_#fff]"
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <div className="my-5 flex justify-center">
                            <div className="grid h-44 w-44 place-items-center rounded-3xl bg-[#e8ecf2] p-4 shadow-[inset_3px_3px_6px_#c8cfd8,inset_-3px_-3px_6px_#fff]">
                                <QrCode size={120} className="text-[#0f172a]" />
                            </div>
                        </div>

                        <h3 className="text-sm font-extrabold text-[#0f172a]">
                            Dokumen Resmi SIAKAD
                        </h3>
                        <p className="mt-1 text-xs text-[#475569]">
                            Rapor ini diterbitkan melalui sistem SIAKAD Jeguk
                            High School. Pindai QR code untuk memverifikasi
                            keaslian dokumen.
                        </p>

                        <button
                            type="button"
                            onClick={() => setIsQrModalOpen(false)}
                            className="mt-6 w-full rounded-full bg-[#2563eb] py-2.5 text-xs font-bold text-white shadow"
                        >
                            Tutup Verifikasi
                        </button>
                    </div>
                </div>
            )}

            {/* =========================================================
          MODAL 2: PRATINJAU DOKUMEN RAPOR
      ========================================================= */}
            {previewReport && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
                    <div className="flex h-[88vh] w-full max-w-3xl flex-col rounded-[32px] bg-[#e8ecf2] p-6 shadow-2xl overflow-hidden">
                        <div className="flex items-center justify-between border-b border-[#d5dce6] pb-3">
                            <div>
                                <span className="text-[10px] font-bold uppercase text-[#64748b]">
                                    Pratinjau Lembar Rapor Digital
                                </span>
                                <h3 className="text-sm font-bold text-[#0f172a]">
                                    Semester {previewReport.semester ?? "-"} •{" "}
                                    {previewReport.academic_year ?? "-"}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setPreviewReport(null)}
                                className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#475569] hover:text-black"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="printable-area mt-4 flex-1 overflow-y-auto rounded-2xl border border-[#d5dce6] bg-[#e8ecf2] p-6 text-xs">
                            <div className="border-b-2 border-[#c8cfd8] pb-3 text-center">
                                <h2 className="text-sm font-bold uppercase text-[#0f172a]">
                                    JEGUK HIGH SCHOOL
                                </h2>
                                <p className="text-[10px] text-[#64748b]">
                                    Laporan Capaian Hasil Belajar Siswa •{" "}
                                    {previewReport.semester ?? "-"}{" "}
                                    {previewReport.academic_year ?? "-"}
                                </p>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                                <div>
                                    Nama: <b>{student.name}</b>
                                </div>
                                <div>NISN: {student.nisn}</div>
                                <div>
                                    Kelas:{" "}
                                    <b>
                                        {previewReport.class_name ??
                                            student.className}
                                    </b>
                                </div>
                                <div>
                                    Wali Kelas:{" "}
                                    <b>
                                        {previewReport.homeroom_teacher ?? "-"}
                                    </b>
                                </div>
                                <div>
                                    Status Rapor:{" "}
                                    <b className="text-[#2563eb]">
                                        {statusLabel(previewReport)}
                                    </b>
                                </div>
                                <div>
                                    Rata-rata: <b>{previewReport.gpa ?? "-"}</b>{" "}
                                    • Peringkat:{" "}
                                    <b>
                                        {previewReport.rank
                                            ? `#${previewReport.rank}`
                                            : "-"}
                                    </b>
                                </div>
                            </div>

                            <div className="mt-5">
                                <ReportDetailsTable report={previewReport} />
                            </div>

                            <div className="mt-5 rounded-xl border border-[#d5dce6] bg-[#e8ecf2] p-4">
                                <p className="font-semibold text-[#334155]">
                                    Catatan Wali Kelas:
                                </p>
                                <p className="mt-1 text-[#475569]">
                                    {previewReport.notes ??
                                        "Belum ada catatan dari wali kelas."}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end gap-2 border-t border-[#d5dce6] pt-3">
                            <button
                                type="button"
                                onClick={() => setPreviewReport(null)}
                                className="rounded-full bg-[#e8ecf2] px-5 py-2 text-xs font-bold text-[#334155]"
                            >
                                Tutup
                            </button>
                            <button
                                type="button"
                                onClick={handlePrint}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-5 py-2 text-xs font-bold text-white shadow"
                            >
                                <Download size={13} /> Cetak Rapor
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
