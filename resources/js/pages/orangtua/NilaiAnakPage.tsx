import { useState, useMemo } from "react";
import { Search, Printer, X } from "lucide-react";
import { Head } from "@inertiajs/react";

interface GradeItem {
  id: number | string;
  subject: string;
  teacher: string;
  assignment: number;
  midterm: number;
  final: number;
  score: number;
  classAverage: number;
}

interface NilaiAnakProps {
  child?: {
    id: number;
    nisn?: string;
    user?: {
      name?: string;
    };
  };
  className?: string;
  classSize?: number;
  academicYear?: string;
  semester?: string;
  reportCard?: {
    gpa?: number;
    rank?: number | null;
    status?: string;
  } | null;
  dbGrades?: GradeItem[];
}

export default function NilaiAnakPage({
  child,
  className = "-",
  classSize = 0,
  academicYear = "2024/2025",
  semester = "Ganjil",
  reportCard,
  dbGrades = [],
}: NilaiAnakProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [printModal, setPrintModal] = useState(false);

  const studentName = child?.user?.name ?? "Siswa Binaan";
  const nisn = child?.nisn ?? "-";

  const filtered = dbGrades.filter((g) =>
    g.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const averageScore = useMemo(() => {
    if (dbGrades.length === 0) return 0;
    const total = dbGrades.reduce((acc, curr) => acc + curr.score, 0);
    return Math.round((total / dbGrades.length) * 10) / 10;
  }, [dbGrades]);

  const passedCount = useMemo(() => {
    return dbGrades.filter((g) => g.score >= 70).length;
  }, [dbGrades]);

  const rankLabel = reportCard?.rank ? `Peringkat #${reportCard.rank}` : "Belum ada rank";
  const rankSub = classSize > 0 ? `Dari ${classSize} Siswa` : "Data kelas kosong";

  return (
    <section className="space-y-6">
      <Head title="Nilai & Rapor Anak | SMA Jeguk Korea" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#475569]">
            {studentName} • {className} • Semester {semester} {academicYear}
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            Perkembangan & Nilai Anak
          </h1>
          <p className="mt-0.5 text-xs text-[#475569]">
            Transkrip evaluasi capaian kompetensi seluruh mata pelajaran Kurikulum Merdeka.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPrintModal(true)}
          className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#2563eb] px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_7px_#c8cfd8] transition hover:bg-[#1d4ed8] sm:self-auto"
        >
          <Printer size={14} />
          Pratinjau Rapor Digital
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Rata-rata Keseluruhan", value: averageScore, sub: "Batas KKTP: 70.0", color: "text-[#0f172a]" },
          { label: "Mata Pelajaran Tuntas", value: `${passedCount}/${dbGrades.length}`, sub: `${dbGrades.length > 0 ? Math.round((passedCount / dbGrades.length) * 100) : 0}% Memenuhi KKTP`, color: "text-[#2563eb]" },
          { label: "Peringkat di Kelas", value: rankLabel, sub: rankSub, color: "text-[#0f172a]" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl bg-[#e8ecf2] p-4 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
            <span className={`block text-[11px] font-bold ${item.color}`}>{item.label}</span>
            <strong className={`mt-1 block text-2xl font-black ${item.color}`}>{item.value}</strong>
            <span className="text-[10px] text-[#475569]">{item.sub}</span>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] bg-[#e8ecf2] p-5 shadow-[6px_6px_14px_#c8cfd8,-6px_-6px_14px_#fff] sm:p-7">
        <div className="flex items-center justify-between pb-4 border-b border-[#d5dce6]">
          <div className="flex items-center gap-2 rounded-full bg-[#e8ecf2] px-3.5 py-2 text-xs shadow-[inset_1.5px_1.5px_3px_#c8cfd8,inset_-1.5px_-1.5px_3px_#fff] w-full sm:w-72">
            <Search size={15} className="text-[#475569]" />
            <input
              type="text"
              placeholder="Cari mata pelajaran..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-xs text-[#0f172a]"
            />
          </div>
          <span className="text-[11px] font-bold text-[#475569] hidden sm:block">
            Target Capaian KKTP: 70.0
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          {dbGrades.length === 0 ? (
            <p className="py-12 text-center text-xs text-[#475569]">
              Belum ada data nilai asesmen untuk semester ini.
            </p>
          ) : filtered.length === 0 ? (
            <p className="py-12 text-center text-xs text-[#475569]">
              Mata pelajaran yang dicari tidak ditemukan.
            </p>
          ) : (
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-[#d5dce6] text-[10px] font-extrabold uppercase tracking-wider text-[#475569]">
                  <th className="py-3 px-3">Mata Pelajaran</th>
                  <th className="py-3 px-2 text-center">Formatif (40%)</th>
                  <th className="py-3 px-2 text-center">STS (30%)</th>
                  <th className="py-3 px-2 text-center">SAS (30%)</th>
                  <th className="py-3 px-2 text-center">Nilai Akhir</th>
                  <th className="py-3 px-3 text-center">Status KKTP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d5dce6] text-xs">
                {filtered.map((item) => {
                  const isTuntas = item.score >= 70;
                  return (
                    <tr key={item.id} className="transition hover:bg-white/30">
                      <td className="py-3.5 px-3">
                        <strong className="block font-bold text-[#0f172a]">{item.subject}</strong>
                        <span className="text-[10px] text-[#64748b]">{item.teacher}</span>
                      </td>
                      <td className="py-3.5 px-2 text-center font-semibold text-[#475569]">{item.assignment}</td>
                      <td className="py-3.5 px-2 text-center font-semibold text-[#475569]">{item.midterm}</td>
                      <td className="py-3.5 px-2 text-center font-semibold text-[#475569]">{item.final}</td>
                      <td className="py-3.5 px-2 text-center">
                        <strong className="text-sm font-extrabold text-[#0f172a]">{item.score}</strong>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            isTuntas ? "bg-[#dbeafe] text-[#2563eb]" : "bg-[#fef3c7] text-[#92400e]"
                          }`}
                        >
                          {isTuntas ? "Tuntas" : "Belum Tuntas"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {printModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="flex h-[88vh] w-full max-w-3xl flex-col rounded-[32px] bg-[#e8ecf2] p-6 shadow-[16px_16px_32px_#c8cfd8,-16px_-16px_32px_#ffffff] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#d5dce6] pb-3">
              <span className="text-xs font-bold text-[#64748b]">Pratinjau Rapor Digital Siswa</span>
              <button
                type="button"
                onClick={() => setPrintModal(false)}
                className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#475569] hover:text-black"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto bg-[#e8ecf2] p-6 rounded-2xl border border-[#d5dce6] text-xs">
              <div className="border-b-2 border-[#c8cfd8] pb-3 text-center">
                <h2 className="text-sm font-bold uppercase text-[#0f172a]">SMA JEGUK KOREA</h2>
                <p className="text-[10px] text-[#64748b]">
                  Laporan Capaian Pembelajaran Siswa Semester {semester} {academicYear}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                <div>Nama: <b>{studentName}</b></div>
                <div>NISN: {nisn}</div>
                <div>Kelas: {className}</div>
                <div>Peringkat: {reportCard?.rank ? `#${reportCard.rank}` : "-"}</div>
              </div>
              <table className="mt-4 w-full border border-[#d5dce6] text-left">
                <thead className="bg-[#e8ecf2] font-bold">
                  <tr className="border-b border-[#d5dce6]">
                    <th className="p-2">Mapel</th>
                    <th className="p-2 text-center">Nilai</th>
                    <th className="p-2">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dbGrades.map((g) => (
                    <tr key={g.id}>
                      <td className="p-2 font-semibold">{g.subject}</td>
                      <td className="p-2 text-center font-bold">{g.score}</td>
                      <td className="p-2 text-[#475569]">
                        {g.score >= 70 ? "Tuntas penguasaan kompetensi." : "Perlu peningkatan belajar."}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
