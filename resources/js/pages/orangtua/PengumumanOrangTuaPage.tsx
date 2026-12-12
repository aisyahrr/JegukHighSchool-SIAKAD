import { useState } from "react";
import { toast } from "sonner";
import { Megaphone, Search, ArrowRight, X } from "lucide-react";
import { Head } from "@inertiajs/react";

interface ParentAnnouncement {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  attachmentName?: string;
}

interface PengumumanOrangTuaProps {
  dbAnnouncements?: Array<{
    id: number;
    title: string;
    content: string;
    category?: string;
    created_at?: string;
    published_at?: string;
  }>;
}

export default function PengumumanOrangTuaPage({ dbAnnouncements = [] }: PengumumanOrangTuaProps) {
  const [announcements] = useState<ParentAnnouncement[]>(() => {
    if (!dbAnnouncements || dbAnnouncements.length === 0) {
      return [];
    }
    return dbAnnouncements.map((item) => {
      const dateVal = item.published_at ?? item.created_at;
      return {
        id: String(item.id),
        title: item.title,
        category: item.category ?? "Pengumuman",
        date: dateVal
          ? new Date(dateVal).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "Hari Ini",
        excerpt: (item.content ?? "").length > 130 ? (item.content ?? "").substring(0, 130) + "..." : (item.content ?? ""),
        content: item.content ?? "",
        attachmentName: undefined,
      };
    });
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<ParentAnnouncement | null>(null);

  const filtered = announcements.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <Head title="Warta & Pengumuman Orang Tua | SMA Jeguk Korea" />
      <div>
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          Portal Informasi Orang Tua
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
          Warta & Edaran Resmi Sekolah
        </h1>
        <p className="mt-0.5 text-xs text-[#475569]">
          Pemberitahuan agenda resmi sekolah, undangan pertemuan, dan kalender akademik.
        </p>
      </div>

      <div className="flex items-center gap-2.5 rounded-full bg-[#e8ecf2] px-4 py-2.5 shadow-[inset_2px_2px_5px_#c8cfd8,inset_-2px_-2px_5px_#fff]">
        <Search size={16} className="text-[#475569]" />
        <input
          type="text"
          placeholder="Cari pengumuman..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-xs text-[#0f172a] outline-none placeholder:text-[#94a3b8]"
        />
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-[28px] bg-[#e8ecf2] p-8 text-center text-xs text-[#475569] shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff]">
            Belum ada pengumuman atau warta sekolah untuk saat ini.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-[28px] bg-[#e8ecf2] p-5 shadow-[5px_5px_12px_#c8cfd8,-5px_-5px_12px_#fff] transition-all duration-200 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#e8ecf2] text-[#0f172a] shadow-[inset_1.5px_1.5px_3px_#c8cfd8,inset_-1.5px_-1.5px_3px_#fff]">
                  <Megaphone size={20} />
                </span>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#dbe8f5] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0f172a]">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-[#475569]">{item.date}</span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#0f172a]">{item.title}</h2>
                  <p className="text-xs text-[#475569] leading-relaxed">{item.excerpt}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#d5dce6] pt-3">
                <span className="text-[11px] text-[#94a3b8]">Tidak ada berkas terlampir</span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-4 py-1.5 text-[11px] font-bold text-white shadow transition hover:bg-[#1d4ed8]"
                >
                  Baca Lengkap <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm">
          <div className="max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-[32px] bg-[#e8ecf2] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#d5dce6] pb-3">
              <div>
                <span className="rounded-full bg-[#dbe8f5] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0f172a]">
                  {selectedItem.category}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#0f172a]">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="grid h-8 w-8 place-items-center rounded-full bg-[#e8ecf2] text-[#475569] shadow-[2px_2px_5px_#c8cfd8,-2px_-2px_5px_#fff]"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-4 rounded-2xl bg-[#e8ecf2] p-4 text-xs leading-relaxed text-[#0f172a] shadow-[inset_1.5px_1.5px_3px_#c8cfd8,inset_-1.5px_-1.5px_3px_#fff]">
              {selectedItem.content}
            </p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full bg-[#2563eb] px-5 py-2 text-xs font-bold text-white shadow"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
