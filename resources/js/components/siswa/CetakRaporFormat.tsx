import { ReportItem } from "@/hooks/siswa/useRaport";

interface CetakRaporProps {
    report: ReportItem;
    student: {
        name: string;
        nisn: string;
    };
}

export function CetakRaporFormat({ report, student }: CetakRaporProps) {
    return (
        <div id="printable-rapor" className="hidden print:block p-8 bg-white text-black font-sans">
            {/* Header / Kop Surat */}
            <div className="border-b-4 border-black pb-4 text-center">
                <h1 className="text-2xl font-black uppercase tracking-wide">KEMENTERIAN PENDIDIKAN DAN KEBUDAYAAN</h1>
                <h2 className="text-xl font-bold uppercase tracking-wider">JEGUK HIGH SCHOOL</h2>
                <p className="text-xs">Jl. Pendidikan No. 123, Jeguk, Korea • Website: www.jeguk.sch.id</p>
            </div>

            {/* Transkrip Header */}
            <div className="my-6 text-center">
                <h3 className="text-base font-extrabold uppercase underline">TRANSKRIP NILAI SEMENTARA / BUKU RAPOR DIGITAL</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-semibold mb-6 border border-black p-4">
                <div className="space-y-1">
                    <p>NAMA PESERTA DIDIK : <span className="font-normal">{student.name}</span></p>
                    <p>NISN / KELAS : <span className="font-normal">{student.nisn} • {report.class_name ?? "-"}</span></p>
                </div>
                <div className="space-y-1">
                    <p>TAHUN AJARAN / SMT : <span className="font-normal">{report.academic_year ?? "-"} • Semester {report.semester ?? "-"}</span></p>
                    <p>WALI KELAS : <span className="font-normal">{report.homeroom_teacher ?? "-"}</span></p>
                </div>
            </div>

            {/* Tabel Nilai */}
            <table className="w-full border-collapse border border-black text-xs">
                <thead>
                    <tr className="bg-gray-200 text-center font-bold">
                        <th className="border border-black p-2 w-12">No</th>
                        <th className="border border-black p-2">Mata Pelajaran</th>
                        <th className="border border-black p-2">Guru Pengampu</th>
                        <th className="border border-black p-2 w-16">Nilai</th>
                        <th className="border border-black p-2 w-16">Predikat</th>
                        <th className="border border-black p-2">Catatan Perkembangan</th>
                    </tr>
                </thead>
                <tbody>
                    {report.details.map((detail, index) => (
                        <tr key={detail.id}>
                            <td className="border border-black p-2 text-center">{index + 1}</td>
                            <td className="border border-black p-2 font-bold">{detail.subject}</td>
                            <td className="border border-black p-2">{detail.teacher}</td>
                            <td className="border border-black p-2 text-center font-bold">{detail.score ?? "-"}</td>
                            <td className="border border-black p-2 text-center font-bold">{detail.grade ?? "-"}</td>
                            <td className="border border-black p-2">{detail.description ?? "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Summary & Kehadiran */}
            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                <div className="border border-black p-3">
                    <p className="font-bold underline mb-1">REKAP KEHADIRAN:</p>
                    <p>• Hadir : {report.attendance !== null ? `${report.attendance}%` : "-"}</p>
                    <p>• Sakit : {report.sick_count} hari</p>
                    <p>• Izin : {report.permission_count} hari</p>
                    <p>• Tanpa Keterangan : {report.absent_count} hari</p>
                </div>
                <div className="border border-black p-3 flex flex-col justify-between">
                    <div>
                        <p className="font-bold underline mb-1">CAPAIAN AKADEMIK:</p>
                        <p>• Rata-rata Rapor (GPA) : <span className="font-bold">{report.gpa ?? "-"}</span></p>
                        <p>• Peringkat Kelas : <span className="font-bold">{report.rank ? `#${report.rank}` : "-"}</span></p>
                    </div>
                    <p className="mt-2 italic text-[10px]">Status: {report.status === 'published' ? 'Diterbitkan & Sah' : 'Draft'}</p>
                </div>
            </div>

            {/* Footer / Tanda Tangan */}
            <div className="mt-10 flex justify-between text-xs">
                <div className="text-center">
                    <p>Orang Tua / Wali Murid</p>
                    <br />
                    <br />
                    <br />
                    <p className="font-bold underline">( ........................................ )</p>
                </div>
                <div className="text-center">
                    <p>Jeguk, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    <p>Wali Kelas</p>
                    <br />
                    <br />
                    <br />
                    <p className="font-bold underline">{report.homeroom_teacher ?? "Wali Kelas"}</p>
                </div>
            </div>
        </div>
    );
}
