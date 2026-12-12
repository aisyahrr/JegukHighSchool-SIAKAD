import { useState, useMemo, type FormEvent } from "react";
import { usePage, useForm } from "@inertiajs/react";
import {
    Download,
    Printer,
    Search,
    Sparkles,
    X,
    GraduationCap,
    Send,
    CheckCircle2,
} from "lucide-react";

interface StudentGrade {
    id: string;
    name: string;
    nisn: string;
    gpa: number;
    rank: number;
    notes?: string;
    status: "Draft" | "Terbit";
    subjectGrades: Record<string, number>;
}

type RankedStudent = StudentGrade & { total: number; average: number };

interface MyClassInfo {
    id: number;
    name: string;
    waliKelas?: {
        nip?: string | null;
        user?: {
            name?: string | null;
        } | null;
    } | null;
}

interface ActiveYearInfo {
    id: number;
    name: string;
}

interface ActiveSemesterInfo {
    id: number;
    name: string;
}

interface RekapNilaiPageProps extends Record<string, unknown> {
    myClass: MyClassInfo | null;
    activeYear: ActiveYearInfo | null;
    activeSemester?: ActiveSemesterInfo | null;
    dbStudents: StudentGrade[];
}

export default function RekapNilaiPage() {
    const {
        myClass,
        activeYear,
        activeSemester,
        dbStudents: students = [],
    } = usePage<RekapNilaiPageProps>().props;

    const [searchQuery, setSearchQuery] = useState("");
    const [printStudent, setPrintStudent] = useState<RankedStudent | null>(null);
    const [publishStudent, setPublishStudent] = useState<RankedStudent | null>(
        null,
    );

    const publishForm = useForm<{
        student_id: number;
        school_class_id: number;
        gpa: number;
        rank: number;
        notes: string;
        status: "Draft" | "Terbit";
    }>({
        student_id: 0,
        school_class_id: 0,
        gpa: 0,
        rank: 1,
        notes: "",
        status: "Terbit",
    });

    const openPublish = (row: RankedStudent) => {
        setPublishStudent(row);
        publishForm.setData({
            student_id: Number(row.id),
            school_class_id: myClass?.id ?? 0,
            gpa: row.gpa ?? row.average,
            rank: row.rank,
            notes: row.notes ?? "",
            status: "Terbit",
        });
        publishForm.clearErrors();
    };

    const submitPublish = (event: FormEvent) => {
        event.preventDefault();

        publishForm.post("/wali-kelas/rapor/publish", {
            preserveScroll: true,
            onSuccess: () => {
                setPublishStudent(null);
                publishForm.reset();
            },
        });
    };

    // Calculate total and ranking
    const rankedStudents = useMemo<RankedStudent[]>(() => {
        const list = students.map((std) => {
            const subjectScores = Object.values(std.subjectGrades ?? {});
            const total = subjectScores.reduce((acc, score) => acc + score, 0);
            const average =
                subjectScores.length > 0
                    ? Math.round((total / subjectScores.length) * 10) / 10
                    : 0;

            return { ...std, total, average };
        });

        list.sort((a, b) => b.average - a.average);

        return list.map((item, index) => ({
            ...item,
            rank: index + 1,
        }));
    }, [students]);

    const filteredStudents = useMemo(() => {
        return rankedStudents.filter((s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.nisn.includes(searchQuery)
        );
    }, [rankedStudents, searchQuery]);

    // Export CSV
    const handleExportCSV = () => {
        const subjectNames = [...new Set(rankedStudents.flatMap(s => Object.keys(s.subjectGrades)))];
        const headers = ["Peringkat", "Nama", "NISN", ...subjectNames, "Rata-rata", "Kehadiran (%)", "Status"];
        
        const rows = rankedStudents.map((s) => [
            s.rank,
            `"${s.name}"`,
            s.nisn,
            ...subjectNames.map(subj => s.subjectGrades[subj] ?? "-"),
            s.average,
            "—", // attendance would need separate data
            s.status,
        ].join(","));

        const blob = new Blob([headers.join(",") + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `Rekap_Nilai_Rapor_${myClass?.name?.replace(/\s+/g, "_") || "Kelas"}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="space-y-6">
            {/* HEADER SECTION */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                        {activeYear ? `Rapor Kurikulum Merdeka • ${activeYear.name}` : "Rapor Kurikulum Merdeka"}
                    </span>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
                        Rekap Nilai & Cetak Rapor Kelas
                    </h1>
                    <p className="mt-0.5 text-xs text-[#475569]">
                        Master spreadsheet kompilasi capaian seluruh mata pelajaran rombel {myClass?.name ?? "XII MIPA 1"}.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleExportCSV}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ecf2] px-4 py-2 text-xs font-bold text-[#0f172a] shadow-[3px_3px_7px_#c8cfd8,-3px_-3px_7px_#fff] transition hover:text-[#0f172a]"
                    >
                        <Download size={14} />
                        Ekspor CSV
                    </button>
                </div>
            </div>

            {/* SPREADSHEET CARD CONTAINER */}
            <div className="rounded-[28px] bg-[#e8ecf2] p-5 shadow-[6px_6px_14px_#c8cfd8,-6px_-6px_14px_#fff] sm:p-7">
                {/* SUBHEADER: SEARCH & SUMMARY */}
                <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-center sm:justify-between border-b border-[#d5dce6]">
                    <div className="flex items-center gap-2.5 rounded-full bg-[#e8ecf2] px-4 py-2 text-xs shadow-[inset_1.5px_1.5px_3px_#c8cfd8,inset_-1.5px_-1.5px_3px_#fff] w-full sm:w-80">
                        <Search size={15} className="text-[#475569]" />
                        <input
                            type="text"
                            placeholder="Cari siswa dalam rekap..."
                            className="w-full bg-transparent outline-none text-xs text-[#0f172a]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ecf2] px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] shadow-[inset_1px_1px_2px_#c8cfd8,inset_-1px_-1px_2px_#fff]">
                            <Sparkles size={13} className="text-[#2563eb]" />
                            KKTP Acuan: <b>70.0</b>
                        </span>
                    </div>
                </div>

                {/* TABEL MASTER SPREADSHEET */}
                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[820px] text-left">
                        <thead>
                            <tr className="border-b border-[#d5dce6] text-[10px] font-extrabold uppercase tracking-wider text-[#475569]">
                                <th className="py-3 px-2 text-center">Rank</th>
                                <th className="py-3 px-3">Nama Siswa</th>
                                <th className="py-3 px-2 text-center">NISN</th>
                                {(() => {
                                    const subjectNames = [...new Set(rankedStudents.flatMap(s => Object.keys(s.subjectGrades)))];
                                    return subjectNames.map((subj, idx) => (
                                        <th key={subj} className="py-3 px-2 text-center text-[10px]">{subj.substring(0, 3).toUpperCase()}</th>
                                    ));
                                })()}
                                <th className="py-3 px-2 text-center">Rata-rata</th>
                                <th className="py-3 px-3 text-center">Aksi Rapor</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#d5dce6] text-xs">
                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={100}
                                        className="py-10 text-center text-xs text-[#64748b]"
                                    >
                                        Belum ada data siswa atau nilai untuk
                                        kelas ini.
                                    </td>
                                </tr>
                            )}
                            {filteredStudents.map((row) => {
                                const subjectNames = [...new Set(rankedStudents.flatMap(s => Object.keys(s.subjectGrades)))];
                                const isPassed = row.average >= 70;

                                return (
                                    <tr key={row.id} className="transition hover:bg-white/30">
                                        {/* RANK */}
                                        <td className="py-3.5 px-2 text-center">
                                            <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-[#2563eb] text-[11px] font-extrabold text-white">
                                                {row.rank}
                                            </span>
                                        </td>

                                        {/* NAME */}
                                        <td className="py-3.5 px-3">
                                            <strong className="block font-bold text-[#0f172a]">{row.name}</strong>
                                            <span className="mt-0.5 flex items-center gap-1.5 text-[10px] text-[#64748b]">
                                                NISN: {row.nisn}
                                                <span
                                                    className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                                                        row.status === "Terbit"
                                                            ? "bg-emerald-100 text-emerald-700"
                                                            : "bg-amber-100 text-amber-700"
                                                    }`}
                                                >
                                                    {row.status === "Terbit" && (
                                                        <CheckCircle2 size={9} />
                                                    )}
                                                    {row.status}
                                                </span>
                                            </span>
                                        </td>

                                        {/* NISN */}
                                        <td className="py-3.5 px-2 text-center text-[10px] text-[#64748b]">{row.nisn}</td>

                                        {/* SUBJECTS */}
                                        {subjectNames.map((subj) => (
                                            <td key={subj} className="py-3.5 px-2 text-center font-semibold text-[#475569]">
                                                {row.subjectGrades[subj] !== undefined ? row.subjectGrades[subj] : "—"}
                                            </td>
                                        ))}

                                        {/* RATA-RATA AKHIR */}
                                        <td className="py-3.5 px-2 text-center">
                                            <strong className={`text-sm font-extrabold ${isPassed ? "text-[#0f172a]" : "text-[#e11d48]"}`}>
                                                {row.average}
                                            </strong>
                                        </td>

                                        {/* CETAK & TERBITKAN RAPOR ACTION */}
                                        <td className="py-3.5 px-3">
                                            <div className="flex flex-col items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => setPrintStudent(row)}
                                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-3.5 py-1 text-[11px] font-bold text-white shadow-[3px_3px_6px_#c8cfd8,-3px_-3px_6px_#ffffff] transition hover:bg-[#1d4ed8]"
                                                >
                                                    <Printer size={12} />
                                                    Cetak Rapor
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => openPublish(row)}
                                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3.5 py-1 text-[11px] font-bold text-white shadow-[3px_3px_6px_#c8cfd8,-3px_-3px_6px_#ffffff] transition hover:bg-[#1e293b]"
                                                >
                                                    <Send size={12} />
                                                    Terbitkan Rapor
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ====================================================================
                MODAL CETAK RAPOR DIGITAL RESMI (A4 / LEGAL FORMAT)
            ==================================================================== */}
            {printStudent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
                    <div className="flex h-[92vh] w-full max-w-4xl flex-col rounded-[32px] bg-[#e8ecf2] p-6 shadow-2xl overflow-hidden">
                        {/* MODAL ACTION BAR */}
                        <div className="flex items-center justify-between border-b border-[#d5dce6] pb-3">
                            <span className="text-xs font-bold text-[#64748b]">
                                Pratinjau Lembar Hasil Belajar Siswa (Rapor Digital)
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-4 py-1.5 text-xs font-bold text-white shadow transition hover:bg-[#1d4ed8]"
                                >
                                    <Printer size={13} />
                                    Print Dokumen
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPrintStudent(null)}
                                    className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#475569] hover:text-black"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        {/* PRINT CANVAS (A4 STYLE FORMAT) */}
                        <div className="mt-4 flex-1 overflow-y-auto rounded-2xl border border-[#d5dce6] bg-[#e8ecf2] p-4 text-[#0f172a] shadow-[3px_3px_6px_#c8cfd8,-3px_-3px_6px_#ffffff] sm:p-8">
                            {/* KOP SURAT SEKOLAH */}
                            <div className="flex items-center gap-4 border-b-2 border-[#c8cfd8] pb-4 text-center">
                                <div className="grid h-16 w-16 place-items-center rounded-full bg-[#2563eb] text-white">
                                    <GraduationCap size={32} />
                                </div>
                                <div className="flex-1 text-center pr-16">
                                    <h2 className="text-base font-extrabold tracking-wide uppercase">
                                        SISTEM INFORMASI AKADEMIK
                                    </h2>
                                    <h3 className="text-lg font-black tracking-wider uppercase text-[#0f172a]">
                                        JEGUK HIGH SCHOOL
                                    </h3>
                                    <p className="text-[11px] text-[#475569]">
                                        Rapor Digital • Tahun Ajaran {activeYear?.name ?? "-"}
                                    </p>
                                </div>
                            </div>

                            {/* IDENTITAS SISWA */}
                            <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                                <div className="space-y-1">
                                    <div className="flex"><span className="w-28 text-[#64748b]">Nama Siswa</span>: <b className="ml-2">{printStudent.name}</b></div>
                                    <div className="flex"><span className="w-28 text-[#64748b]">NISN</span>: <span className="ml-2">{printStudent.nisn}</span></div>
                                    <div className="flex"><span className="w-28 text-[#64748b]">Kelas / Fase</span>: <span className="ml-2">{myClass?.name ?? "XII MIPA 1"} / Fase F</span></div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex"><span className="w-28 text-[#64748b]">Semester</span>: <span className="ml-2">{activeSemester?.name ?? "Ganjil"}</span></div>
                                    <div className="flex"><span className="w-28 text-[#64748b]">Tahun Ajaran</span>: <span className="ml-2">{activeYear?.name ?? "-"}</span></div>
                                    <div className="flex"><span className="w-28 text-[#64748b]">Peringkat Kelas</span>: <b className="ml-2">Rank #{printStudent.rank}</b></div>
                                </div>
                            </div>

                            {/* TABEL CAPAIAN MATA PELAJARAN */}
                            <div className="mt-6 overflow-x-auto">
                                <table className="w-full min-w-[560px] border border-[#d5dce6] text-left text-xs">
                                    <thead className="bg-[#e8ecf2] text-[11px] font-bold text-[#334155]">
                                        <tr className="border-b border-[#d5dce6]">
                                            <th className="py-2.5 px-3 border-r border-[#d5dce6] text-center w-10">No</th>
                                            <th className="py-2.5 px-3 border-r border-[#d5dce6]">Mata Pelajaran</th>
                                            <th className="py-2.5 px-3 border-r border-[#d5dce6] text-center w-24">KKTP</th>
                                            <th className="py-2.5 px-3 border-r border-[#d5dce6] text-center w-24">Nilai Akhir</th>
                                            <th className="py-2.5 px-3">Capaian Kompetensi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {(() => {
                                            const subjectNames = [...new Set(rankedStudents.flatMap(s => Object.keys(s.subjectGrades)))];
                                            return subjectNames.map((subj, idx) => (
                                                <tr key={subj}>
                                                    <td className="py-2 px-3 border-r border-[#d5dce6] text-center">{idx + 1}</td>
                                                    <td className="py-2 px-3 border-r border-[#d5dce6] font-semibold">{subj}</td>
                                                    <td className="py-2 px-3 border-r border-[#d5dce6] text-center">70</td>
                                                    <td className="py-2 px-3 border-r border-[#d5dce6] text-center font-bold">{printStudent.subjectGrades[subj] ?? "—"}</td>
                                                    <td className="py-2 px-3 text-[11px] text-[#475569]">
                                                        {(printStudent.subjectGrades[subj] ?? 0) >= 85
                                                            ? "Sangat baik dalam menguasai konsep dan penerapan teori terapan."
                                                            : "Menunjukkan pemahaman yang cukup dalam capaian materi pembelajaran."}
                                                    </td>
                                                </tr>
                                            ));
                                        })()}
                                    </tbody>
                                </table>
                            </div>

                            {/* CATATAN WALI KELAS */}
                            <div className="mt-6 rounded-lg border border-[#d5dce6] p-3 text-xs">
                                <span className="block font-bold text-[#334155]">Catatan Wali Kelas:</span>
                                <p className="mt-1 text-[#475569] leading-relaxed italic">
                                    {printStudent.notes ?? "Pertahankan prestasi akademik dan keaktifan positif selama proses pembelajaran. Tingkatkan terus kedisiplinan dan semangat kolaborasi bersama rekan sekelas."}
                                </p>
                            </div>

                            {/* TANDA TANGAN */}
                            <div className="mt-10 grid grid-cols-2 text-center text-xs">
                                <div>
                                    <p className="text-[#64748b]">Mengetahui,</p>
                                    <p className="font-semibold text-[#334155]">Orang Tua / Wali Murid</p>
                                    <div className="h-16" />
                                    <p className="font-bold underline text-[#0f172a]">( ........................................ )</p>
                                </div>
                                <div>
                                    <p className="text-[#64748b]">
                                        {new Intl.DateTimeFormat("id-ID", {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                        }).format(new Date())}
                                    </p>
                                    <p className="font-semibold text-[#334155]">Wali Kelas {myClass?.name ?? "-"}</p>
                                    <div className="h-16" />
                                    <p className="font-bold underline text-[#0f172a]">{myClass?.waliKelas?.user?.name ?? "-"}</p>
                                    <p className="text-[10px] text-[#64748b]">NIP. {myClass?.waliKelas?.nip ?? "-"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* ====================================================================
                MODAL TERBITKAN RAPOR
            ==================================================================== */}
            {publishStudent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
                    <form
                        onSubmit={submitPublish}
                        className="w-full max-w-md rounded-[32px] bg-[#e8ecf2] p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between border-b border-[#d5dce6] pb-3">
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                                    Terbitkan Rapor
                                </span>
                                <h3 className="text-sm font-extrabold text-[#0f172a]">
                                    {publishStudent.name}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setPublishStudent(null)}
                                className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#475569] hover:text-black"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="mt-4 space-y-3 text-xs">
                            <div className="rounded-2xl bg-[#e8ecf2] p-3 text-[11px] text-[#475569] shadow-[inset_2px_2px_4px_#c8cfd8,inset_-2px_-2px_4px_#fff]">
                                NISN: <b>{publishStudent.nisn}</b> • Kelas:{" "}
                                <b>{myClass?.name ?? "-"}</b> • Rata-rata:{" "}
                                <b>{publishStudent.average}</b>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <label className="block">
                                    <span className="mb-1 block font-bold text-[#475569]">
                                        Rata-rata / GPA
                                    </span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={100}
                                        step="0.1"
                                        value={publishForm.data.gpa}
                                        onChange={(e) =>
                                            publishForm.setData(
                                                "gpa",
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#d5dce6] bg-white/60 px-3 py-2 text-[#0f172a] outline-none focus:border-[#2563eb]"
                                    />
                                    {publishForm.errors.gpa && (
                                        <span className="mt-1 block text-[10px] text-[#e11d48]">
                                            {publishForm.errors.gpa}
                                        </span>
                                    )}
                                </label>

                                <label className="block">
                                    <span className="mb-1 block font-bold text-[#475569]">
                                        Peringkat
                                    </span>
                                    <input
                                        type="number"
                                        min={1}
                                        value={publishForm.data.rank}
                                        onChange={(e) =>
                                            publishForm.setData(
                                                "rank",
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#d5dce6] bg-white/60 px-3 py-2 text-[#0f172a] outline-none focus:border-[#2563eb]"
                                    />
                                    {publishForm.errors.rank && (
                                        <span className="mt-1 block text-[10px] text-[#e11d48]">
                                            {publishForm.errors.rank}
                                        </span>
                                    )}
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-1 block font-bold text-[#475569]">
                                    Status
                                </span>
                                <select
                                    value={publishForm.data.status}
                                    onChange={(e) =>
                                        publishForm.setData(
                                            "status",
                                            e.target.value as
                                                | "Draft"
                                                | "Terbit",
                                        )
                                    }
                                    className="w-full rounded-xl border border-[#d5dce6] bg-white/60 px-3 py-2 text-[#0f172a] outline-none focus:border-[#2563eb]"
                                >
                                    <option value="Terbit">Terbit</option>
                                    <option value="Draft">Draft</option>
                                </select>
                                {publishForm.errors.status && (
                                    <span className="mt-1 block text-[10px] text-[#e11d48]">
                                        {publishForm.errors.status}
                                    </span>
                                )}
                            </label>

                            <label className="block">
                                <span className="mb-1 block font-bold text-[#475569]">
                                    Catatan Wali Kelas
                                </span>
                                <textarea
                                    rows={4}
                                    value={publishForm.data.notes}
                                    onChange={(e) =>
                                        publishForm.setData(
                                            "notes",
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Tulis catatan perkembangan siswa..."
                                    className="w-full resize-none rounded-xl border border-[#d5dce6] bg-white/60 px-3 py-2 text-[#0f172a] outline-none focus:border-[#2563eb]"
                                />
                                {publishForm.errors.notes && (
                                    <span className="mt-1 block text-[10px] text-[#e11d48]">
                                        {publishForm.errors.notes}
                                    </span>
                                )}
                            </label>

                            {publishForm.errors.student_id && (
                                <p className="text-[10px] text-[#e11d48]">
                                    {publishForm.errors.student_id}
                                </p>
                            )}
                            {publishForm.errors.school_class_id && (
                                <p className="text-[10px] text-[#e11d48]">
                                    {publishForm.errors.school_class_id}
                                </p>
                            )}
                        </div>

                        <div className="mt-5 flex justify-end gap-2 border-t border-[#d5dce6] pt-3">
                            <button
                                type="button"
                                onClick={() => setPublishStudent(null)}
                                className="rounded-full bg-[#e8ecf2] px-5 py-2 text-xs font-bold text-[#334155]"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={publishForm.processing}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-5 py-2 text-xs font-bold text-white shadow transition hover:bg-[#1d4ed8] disabled:opacity-60"
                            >
                                <Send size={13} />
                                {publishForm.processing
                                    ? "Menyimpan..."
                                    : "Simpan Rapor"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
}