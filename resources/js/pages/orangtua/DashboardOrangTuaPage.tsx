import { Head, Link } from "@inertiajs/react";
import { Phone, CreditCard } from "lucide-react";
import { BarChart, type BarChartPoint } from "@/components/charts/LineChart";

interface DashboardOrangTuaProps {
  error?: string;
  studentInfo?: {
    name?: string;
    nisn?: string;
    rombel?: string;
    academicYear?: string;
    semester?: string;
    classSize?: number;
    homeroomTeacher?: string;
    homeroomPhone?: string;
    todayStatus?: string;
    overallAverage?: number;
    rank?: number | null;
    attendanceRate?: number;
  };
  urgentAlerts?: Array<{
    id: number;
    title: string;
    category?: string;
    date: string;
    desc: string;
    isImportant?: boolean;
  }>;
  recentGrades?: Array<{
    subject: string;
    type: string;
    score: number;
    kktp: number;
  }> | null;
  payments?: Array<{
    id: number;
    title: string;
    amount: number;
    status: "pending" | "lunas";
    due_date: string;
  }>;
  gradeTrend?: BarChartPoint[];
}

function formatDate(value?: string | null) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardOrangTuaPage({
  error,
  studentInfo,
  urgentAlerts = [],
  recentGrades,
  payments = [],
  gradeTrend = [],
}: DashboardOrangTuaProps) {
  if (error || !studentInfo) {
    return (
      <section className="space-y-6">
        <Head title="Dashboard Wali Murid | SMK Jeguk Korea" />
        <div className="rounded-[28px] bg-[#e8ecf2] p-8 text-center shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
          <h2 className="text-sm font-extrabold text-[#0f172a]">Data Anak Belum Tersedia</h2>
          <p className="mt-1 text-xs text-[#475569]">
            {error ?? "Akun orang tua ini belum terhubung dengan data siswa. Silakan hubungi administrator sekolah."}
          </p>
        </div>
      </section>
    );
  }

  const alerts = urgentAlerts ?? [];
  const grades = recentGrades ?? [];
  const waPhone = (studentInfo.homeroomPhone ?? "").replace(/\D/g, "");
  const canContact = waPhone.length > 0 && studentInfo.homeroomPhone !== "-";
  const rankLabel = studentInfo.rank ? `#${studentInfo.rank}` : "-";
  const rankSub = studentInfo.classSize ? `Dari ${studentInfo.classSize} Siswa` : "Belum dipublikasikan";

  return (
    <section className="space-y-6">
      <Head title="Dashboard Wali Murid | SMK Jeguk Korea" />
      {/* HEADER: KARTU IDENTITAS SISWA BINAAN */}
      <div className="flex flex-col gap-4 rounded-[28px] bg-[#e8ecf2] p-5 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#2563eb] text-xl font-black text-white shadow-[3px_3px_6px_#c8cfd8,-3px_-3px_6px_#ffffff]">
            {(studentInfo.name ?? "?").charAt(0)}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#dbe8f5] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0f172a]">
                {studentInfo.rombel ?? "-"}
              </span>
              <span className="text-[11px] font-bold text-[#475569]">
                NISN: {studentInfo.nisn ?? "-"}
              </span>
            </div>
            <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#0f172a]">
              {studentInfo.name ?? "-"}
            </h1>
            <p className="text-xs text-[#475569]">
              Wali Kelas: <b>{studentInfo.homeroomTeacher ?? "-"}</b>
            </p>
          </div>
        </div>

        {/* HUBUNGI WALI KELAS */}
        <button
          type="button"
          disabled={!canContact}
          onClick={() => {
            const text = `Halo Bapak/Ibu ${studentInfo.homeroomTeacher ?? ""}, saya orang tua dari ${studentInfo.name ?? ""} ingin menanyakan perkembangan ananda.`;
            window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`, "_blank");
          }}
          className="inline-flex items-center gap-2 self-start rounded-full bg-[#2563eb] px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_6px_#c8cfd8] transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <Phone size={13} />
          <span>Kontak Wali Kelas</span>
        </button>
      </div>

      {/* TOP SUMMARY ARRAY METRICS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Presensi Hari Ini",
            value: studentInfo.todayStatus ?? "Belum tercatat",
            sub: "Status presensi hari ini",
            colorText: "text-[#2563eb]",
            isAlert: false,
          },
          {
            label: "Rata-rata Nilai",
            value: studentInfo.overallAverage ?? 0,
            sub: "Target KKTP: 70.0",
            colorText: "text-[#0f172a]",
            isAlert: false,
          },
          {
            label: "Peringkat Kelas",
            value: rankLabel,
            sub: rankSub,
            colorText: "text-[#0f172a]",
            isAlert: false,
          },
          {
            label: "Tingkat Kehadiran",
            value: `${studentInfo.attendanceRate ?? 0}%`,
            sub: `Semester ${studentInfo.semester ?? "-"}`,
            colorText: "text-[#2563eb]",
            isAlert: false,
          },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-2xl bg-[#e8ecf2] p-4 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff] ${
              item.isAlert ? "border-l-4 border-[#ef4444]" : ""
            }`}
          >
            <span className={`block text-[11px] font-bold ${item.colorText}`}>
              {item.label}
            </span>
            <strong className={`mt-1 block text-2xl font-black ${item.colorText}`}>
              {item.value}
            </strong>
            <span className="text-[10px] text-[#475569]">{item.sub}</span>
          </div>
        ))}
      </div>

      {/* DUA KOLOM: WARTA PENTING & NILAI TERBARU */}
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        {/* KOLOM KIRI: WARTA & PEMBERITAHUAN */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0f172a]">Agenda & Warta Sekolah</h2>
            <Link href="/orang-tua/pengumuman" className="text-xs font-bold text-[#2563eb] hover:underline">
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="rounded-[24px] bg-[#e8ecf2] p-5 text-center shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
                <p className="text-xs text-[#475569]">Belum ada pengumuman terbaru untuk orang tua.</p>
              </div>
            ) : (
              alerts.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[24px] bg-[#e8ecf2] p-4 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff] border-l-4 border-[#2563eb]"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#dbe8f5] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0f172a]">
                      {item.category ?? "Pengumuman"}
                    </span>
                    <span className="text-[11px] font-semibold text-[#475569]">{item.date}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* KOLOM KANAN: NILAI ASESMEN TERBARU */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0f172a]">Capaian Asesmen Terakhir</h2>
            <Link href="/orang-tua/nilai" className="text-xs font-bold text-[#2563eb] hover:underline">
              Buku Nilai Lengkap
            </Link>
          </div>

          <div className="rounded-[28px] bg-[#e8ecf2] p-5 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
            {grades.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#475569]">
                Belum ada nilai asesmen yang dipublikasikan.
              </p>
            ) : (
              <div className="divide-y divide-[#d5dce6]">
                {grades.map((g, i) => (
                  <div key={i} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <div>
                      <strong className="block text-xs font-bold text-[#0f172a]">{g.subject}</strong>
                      <span className="text-[11px] text-[#64748b]">{g.type}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-base font-black text-[#0f172a]">{g.score}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                          g.score >= g.kktp
                            ? "bg-[#dbeafe] text-[#2563eb]"
                            : "bg-[#fef3c7] text-[#92400e]"
                        }`}
                      >
                        {g.score >= g.kktp ? "Tuntas KKTP" : "Belum Tuntas"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GRAFIK TREN NILAI ANAK */}
      <div className="rounded-[28px] bg-[#e8ecf2] p-5 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#0f172a]">Tren Nilai Ananda</h2>
            <p className="text-[11px] text-[#64748b]">
              Perkembangan nilai dari asesmen terakhir yang telah dinilai guru.
            </p>
          </div>
          <span className="rounded-full bg-[#dbeafe] px-3 py-1 text-[10px] font-extrabold text-[#2563eb]">
            Rata-rata {studentInfo.overallAverage ?? 0}
          </span>
        </div>
        <div className="mt-4">
          <BarChart
            data={gradeTrend}
            maxValue={100}
            valueSuffix=" poin"
            emptyText="Belum ada nilai asesmen untuk ditampilkan."
          />
        </div>
      </div>

      {/* PANEL SPP & ADMINISTRASI */}
      <div className="rounded-[28px] bg-[#e8ecf2] p-5 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-[#0f172a]" />
            <h2 className="text-sm font-extrabold text-[#0f172a]">Status Pembayaran & SPP Terkini</h2>
          </div>
          <Link href="/orang-tua/keuangan" className="text-xs font-bold text-[#2563eb] hover:underline">
            Kelola Pembayaran
          </Link>
        </div>
        {payments.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#475569]">Belum ada tagihan administrasi.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {payments.slice(0, 3).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-2xl bg-[#e8ecf2] p-3.5 shadow-[inset_2px_2px_4px_#c8cfd8,inset_-2px_-2px_4px_#fff]"
              >
                <div>
                  <h4 className="text-xs font-bold text-[#0f172a]">{p.title}</h4>
                  <span className="text-[10px] text-[#475569]">Jatuh Tempo: {formatDate(p.due_date)}</span>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-extrabold text-[#0f172a]">
                    Rp {Number(p.amount).toLocaleString("id-ID")}
                  </span>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-black uppercase ${
                      p.status === "lunas"
                        ? "bg-[#dbeafe] text-[#2563eb]"
                        : "bg-[#fef3c7] text-[#92400e]"
                    }`}
                  >
                    {p.status === "lunas" ? "Lunas" : "Belum Lunas"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
