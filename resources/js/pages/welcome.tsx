import { useEffect } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    CalendarCheck2,
    ClipboardList,
    GraduationCap,
    Megaphone,
    Users,
    Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import logo from "@/assets/Icon.png";

type PageProps = {
    auth?: {
        user?: {
            name?: string;
            role?: string;
        } | null;
        roles?: string[];
    };
};

const programs = [
    {
        number: "01",
        title: "K-Tech & Robotics (로봇공학)",
        description:
            "Kejuruan teknologi tinggi berstandar industri Korea, fokus pada otomasi industri, robotika, dan teknologi jaringan pintar.",
    },
    {
        number: "02",
        title: "K-Content & Media Art (미디어)",
        description:
            "Pengembangan bakat di bidang produksi K-Drama, animasi 3D, sinematografi, dan manajemen industri hiburan digital.",
    },
    {
        number: "03",
        title: "K-Culinary & Hospitality (조리학)",
        description:
            "Seni kuliner otentik Korea dan internasional, tata boga profesional, serta manajemen perhotelan standar Seoul.",
    },
];

const facilities = [
    {
        title: "Smart Robotics Lab",
        category: "K-TECH & AUTOMATION",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=85",
    },
    {
        title: "K-Media & Broadcasting Studio",
        category: "DIGITAL CREATIVE",
        image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=900&q=85",
    },
    {
        title: "Seoul Culinary Kitchen",
        category: "GASTRONOMY LAB",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=900&q=85",
    },
];

type Feature = {
    icon: LucideIcon;
    title: string;
    description: string;
};

const features: Feature[] = [
    {
        icon: Users,
        title: "Multi-Role Portal",
        description:
            "Satu pintu untuk Admin, Guru, Wali Kelas, Siswa, dan Orang Tua dengan hak akses dan dashboard masing-masing.",
    },
    {
        icon: CalendarCheck2,
        title: "Presensi & Izin Digital",
        description:
            "Rekam kehadiran siswa per pertemuan, ajukan izin/sakit, dan verifikasi langsung oleh wali kelas secara real-time.",
    },
    {
        icon: GraduationCap,
        title: "Nilai & Rapor Online",
        description:
            "Asesmen formatif hingga sumatif, rekap nilai otomatis, dan publikasi rapor digital yang bisa diakses kapan saja.",
    },
    {
        icon: ClipboardList,
        title: "Kuis & Tugas Online",
        description:
            "Buat kuis pilihan ganda maupun uraian, siswa mengerjakan secara online, dan guru menilai langsung dari portal.",
    },
    {
        icon: Wallet,
        title: "Keuangan & SPP",
        description:
            "Kelola tagihan sekolah dan pantau status pembayaran SPP siswa dengan riwayat transaksi yang transparan.",
    },
    {
        icon: Megaphone,
        title: "Pengumuman & Materi",
        description:
            "Distribusi pengumuman terjadwal dan materi pembelajaran digital terpusat untuk seluruh warga sekolah.",
    },
];

export default function Welcome() {
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user;
    const isLoggedIn = Boolean(user);
    const role = auth?.roles?.[0] ?? user?.role;

    const dashboardPaths: Record<string, string> = {
        admin: "/admin",
        guru: "/guru",
        "wali-kelas": "/wali-kelas",
        siswa: "/siswa",
        orangtua: "/orang-tua",
    };

    const dashboardUrl = (role && dashboardPaths[role]) || "/login";

    useEffect(() => {
        const elements = Array.from(
            document.querySelectorAll<HTMLElement>(
                ".reveal, .reveal-left, .reveal-right, .reveal-scale",
            ),
        );

        if (!("IntersectionObserver" in window) || elements.length === 0) {
            elements.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <Head title="Jeguk Korean Vocational High School | 제국 직업고등학교" />

            {/* Background utama menggunakan warna dasar Neumorphic soft off-white */}
            <div className="min-h-screen bg-[#e8ecf2] text-[#0f172a] selection:bg-[#3b82f6] selection:text-white">
                {/* NAVBAR */}
                <header className="absolute left-0 right-0 top-0 z-50">
                    <nav className="reveal mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 lg:px-16">
                        <a href="#" className="flex items-center gap-3 group">
                            <div className="flex h-11 w-11 sm:h-13 sm:w-13 p-1 items-center justify-center rounded-2xl bg-[#e8ecf2] text-[#0f172a] shadow-[8px_8px_16px_#c8cfd8,-8px_-8px_16px_#ffffff] transition-all group-hover:shadow-[inset_4px_4px_8px_#c8cfd8,inset_-4px_-4px_8px_#ffffff]">
                                <img src={logo} alt="Icon" width={100} />
                            </div>

                            <div>
                                <p className="text-sm font-bold tracking-[0.15em] text-[#0f172a]">
                                    JEGUK
                                </p>
                                <p className="text-[9px] tracking-[0.25em] text-[#64748B]">
                                    VOCATIONAL HIGH SCHOOL
                                </p>
                            </div>
                        </a>

                        <div className="hidden items-center gap-8 text-sm font-semibold text-[#475569] md:flex">
                            <a
                                href="#about"
                                className="transition hover:text-[#0f172a]"
                            >
                                About Us
                            </a>
                            <a
                                href="#programs"
                                className="transition hover:text-[#0f172a]"
                            >
                                Academics
                            </a>
                            <a
                                href="#facilities"
                                className="transition hover:text-[#0f172a]"
                            >
                                Facilities
                            </a>
                            <a
                                href="#features"
                                className="transition hover:text-[#0f172a]"
                            >
                                Features
                            </a>
                            <a
                                href="#admission"
                                className="transition hover:text-[#0f172a]"
                            >
                                Admission
                            </a>
                        </div>

                        {/* Neumorphic Button Header */}
                        <Link
                            href={dashboardUrl}
                            className="rounded-full bg-[#e8ecf2] px-3 sm:px-7 py-3 text-xs font-bold text-[#0f172a] shadow-[6px_6px_12px_#c8cfd8,-6px_-6px_12px_#ffffff] transition-all hover:shadow-[inset_3px_3px_6px_#c8cfd8,inset_-3px_-3px_6px_#ffffff]"
                        >
                            Student Portal
                        </Link>
                    </nav>
                </header>

                {/* HERO SECTION */}
                <section className="relative flex min-h-[700px] items-center overflow-hidden bg-[#e8ecf2] lg:min-h-[780px]">
                    <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-30 md:pt-44 lg:px-16">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-7">
                                <div className="reveal mb-6 inline-flex items-center gap-3 rounded-full bg-[#e8ecf2] px-4 py-2 shadow-[inset_3px_3px_6px_#c8cfd8,inset_-3px_-3px_6px_#ffffff]">
                                    <span className="pulse-dot h-2 w-2 rounded-full bg-[#3b82f6]" />
                                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#3b82f6]">
                                        Welcome to Jeguk Vocational School (제국고)
                                    </span>
                                </div>

                                <h1
                                    className="reveal text-5xl font-extrabold leading-[1.12] tracking-tight text-[#0f172a] sm:text-6xl lg:text-7xl"
                                    style={{ animationDelay: "80ms" }}
                                >
                                    Shape Your <br />
                                    <span className="italic text-[#2563eb]">
                                        Own Future.
                                    </span>
                                </h1>

                                <p
                                    className="reveal mt-6 max-w-xl text-base leading-8 text-[#64748B] sm:text-lg"
                                    style={{ animationDelay: "160ms" }}
                                >
                                    SMA Berstandar Korea dengan 3 kejuruan unggulan:
                                    <br />
                                    K-Tech & Robotics • K-Content • K-Culinary
                                </p>

                                <div
                                    className="reveal mt-10 flex flex-wrap gap-5"
                                    style={{ animationDelay: "240ms" }}
                                >
                                    {/* Primary Neumorphic Convex Button */}
                                    <a
                                        href="#about"
                                        className="rounded-full bg-[#2563eb] px-8 py-4 text-sm font-bold text-white shadow-[6px_6px_14px_#c8cfd8,-6px_-6px_14px_#ffffff] transition-all hover:shadow-[inset_3px_3px_6px_#0f172a,inset_-3px_-3px_6px_#3b82f6]"
                                    >
                                        Discover Our School
                                    </a>

                                    {/* Secondary Neumorphic Concave Button */}
                                    <Link
                                        href={dashboardUrl}
                                        className="rounded-full bg-[#e8ecf2] px-8 py-4 text-sm font-bold text-[#0f172a] shadow-[6px_6px_12px_#c8cfd8,-6px_-6px_12px_#ffffff] transition-all hover:shadow-[inset_4px_4px_8px_#c8cfd8,inset_-4px_-4px_8px_#ffffff]"
                                    >
                                        Enter Student Portal
                                    </Link>
                                </div>
                            </div>

                            {/* Hero Card Visual with Neumorphic Floating Effect */}
                            <div
                                className="reveal-right lg:col-span-5"
                                style={{ animationDelay: "200ms" }}
                            >
                                <div className="float-soft">
                        <div className="reveal-left relative rounded-3xl p-4 bg-[#e8ecf2] shadow-[12px_12px_24px_#c8cfd8,-12px_-12px_24px_#ffffff]">
                                        <div className="overflow-hidden rounded-2xl shadow-[inset_6px_6px_12px_#c8cfd8,inset_-6px_-6px_12px_#ffffff]">
                                            <img
                                                src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000&q=90"
                                                alt="Campus Hero"
                                                className="hero-zoom sm:h-[300px] md:h-[380px] w-full object-cover"
                                            />
                                        </div>
                                        <div
                                            className="reveal absolute -bottom-6 -left-6 rounded-2xl bg-[#e8ecf2] p-5 shadow-[10px_10px_20px_#c8cfd8,-10px_-10px_20px_#ffffff]"
                                            style={{ animationDelay: "520ms" }}
                                        >
                                            <p className="text-2xl font-black text-[#0f172a]">
                                                Excellence
                                            </p>
                                            <p className="text-xs text-[#64748B] font-semibold mt-1">
                                                Beyond Limits
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Bar */}
                        <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-3">
                            {[
                                { num: "01", label: "K-Tech & Automation" },
                                { num: "02", label: "K-Content & Media" },
                                { num: "03", label: "K-Culinary Arts" },
                            ].map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="reveal rounded-2xl bg-[#e8ecf2] p-6 shadow-[8px_8px_16px_#c8cfd8,-8px_-8px_16px_#ffffff] flex items-center gap-5"
                                    style={{ animationDelay: `${idx * 110}ms` }}
                                >
                                    <span className="text-3xl font-black text-[#2563eb]">
                                        {stat.num}
                                    </span>
                                    <span className="text-sm font-bold text-[#0f172a]">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ABOUT SECTION */}
                <section id="about" className="px-6 py-24 lg:px-16 lg:py-32">
                    <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-2">
                        <div className="relative rounded-3xl p-4 bg-[#e8ecf2] shadow-[12px_12px_24px_#c8cfd8,-12px_-12px_24px_#ffffff]">
                            <div className="overflow-hidden rounded-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000&q=85"
                                    alt="Students learning together"
                                    className="h-[300px] sm:h-[380px] w-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="reveal-right" style={{ animationDelay: "120ms" }}>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#2563eb]">
                                About Jeguk Vocational
                            </p>

                            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#0f172a] md:text-5xl">
                                 SMA Unggulan <br />Standar Industri Korea.
                            </h2>

                            <p className="mt-6 leading-8 text-[#64748B]">
                                 SMA Jeguk Korea (제국고등학교) adalah sekolah menengah terdepan yang memadukan kurikulum nasional dengan standar kompetensi industri Korea Selatan, mencetak tenaga ahli yang siap kerja di tingkat global.
                            </p>

                            <p className="mt-4 leading-8 text-[#64748B]">
                                Through an inspiring environment and meaningful
                                learning experiences, we prepare students to
                                face tomorrow with confidence.
                            </p>

                            <a
                                href="#programs"
                                className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#0f172a] transition hover:translate-x-2"
                            >
                                Explore Our Approach <span>→</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* PROGRAMS SECTION */}
                <section id="programs" className="px-6 py-24 lg:px-16">
                    <div className="mx-auto max-w-[1280px]">
                        <div className="reveal max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#2563eb]">
                                Our Philosophy
                            </p>
                            <h2 className="mt-4 text-4xl font-bold text-[#0f172a] md:text-5xl">
                                Education with Purpose.
                            </h2>
                            <p className="mt-4 leading-7 text-[#64748B]">
                                We create opportunities for students to discover
                                their strengths and develop the skills needed to
                                thrive.
                            </p>
                        </div>

                        <div className="mt-14 grid gap-8 md:grid-cols-3">
                            {programs.map((program, index) => (
                                <article
                                    key={program.number}
                                    className="reveal group rounded-3xl bg-[#e8ecf2] p-8 shadow-[10px_10px_20px_#c8cfd8,-10px_-10px_20px_#ffffff] transition-all duration-300 hover:-translate-y-1 hover:shadow-[inset_6px_6px_12px_#c8cfd8,inset_-6px_-6px_12px_#ffffff]"
                                    style={{ animationDelay: `${index * 110}ms` }}
                                >
                                    <p className="text-sm font-bold tracking-widest text-[#2563eb]">
                                        {program.number}
                                    </p>

                                    <div className="my-6 h-px w-full bg-[#c8cfd8]" />

                                    <h3 className="text-2xl font-bold text-[#0f172a]">
                                        {program.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-[#64748B]">
                                        {program.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FACILITIES SECTION */}
                <section id="facilities" className="px-6 py-24 lg:px-16">
                    <div className="mx-auto max-w-[1280px]">
                        <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#2563eb]">
                                Jeguk Campus Life
                            </p>
                            <h2 className="mt-4 text-4xl font-bold text-[#0f172a] md:text-5xl">
                                Fasilitas Berstandar Seoul.
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-7 text-[#64748B]">
                            Laboratorium berteknologi tinggi dan studio kreatif modern untuk menunjang keahlian praktis siswa.
                        </p>
                        </div>

                        <div className="mt-12 grid gap-8 md:grid-cols-3">
                            {facilities.map((facility, index) => (
                                <article
                                    key={facility.title}
                                    className="reveal group overflow-hidden rounded-3xl bg-[#e8ecf2] p-4 shadow-[10px_10px_20px_#c8cfd8,-10px_-10px_20px_#ffffff] transition-all duration-300 hover:-translate-y-1"
                                    style={{ animationDelay: `${index * 110}ms` }}
                                >
                                    <div className="overflow-hidden rounded-2xl">
                                        <img
                                            src={facility.image}
                                            alt={facility.title}
                                            className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className="p-4">
                                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#2563eb]">
                                            {facility.category}
                                        </p>
                                        <h3 className="mt-2 text-xl font-bold text-[#0f172a]">
                                            {facility.title}
                                        </h3>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FEATURES SECTION */}
                <section id="features" className="px-6 py-24 lg:px-16">
                    <div className="mx-auto max-w-[1280px]">
                        <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#2563eb]">
                                    Portal Akademik
                                </p>
                                <h2 className="mt-4 text-4xl font-bold text-[#0f172a] md:text-5xl">
                                    Fitur SIAKAD Terintegrasi.
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-7 text-[#64748B]">
                                Dari presensi hingga rapor digital, seluruh
                                aktivitas akademik terhubung dalam satu sistem
                                yang mudah digunakan.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <article
                                        key={feature.title}
                                        className="reveal group rounded-3xl bg-[#e8ecf2] p-8 shadow-[10px_10px_20px_#c8cfd8,-10px_-10px_20px_#ffffff] transition-all duration-300 hover:-translate-y-1 hover:shadow-[inset_6px_6px_12px_#c8cfd8,inset_-6px_-6px_12px_#ffffff]"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8ecf2] text-[#2563eb] shadow-[6px_6px_12px_#c8cfd8,-6px_-6px_12px_#ffffff] transition-all duration-300 group-hover:shadow-[inset_3px_3px_6px_#c8cfd8,inset_-3px_-3px_6px_#ffffff]">
                                            <Icon className="h-6 w-6" strokeWidth={2} />
                                        </div>

                                        <h3 className="mt-6 text-xl font-bold text-[#0f172a]">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#64748B]">
                                            {feature.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ADMISSION CTA */}
                <section id="admission" className="px-6 pb-24 lg:px-16">
                    <div className="reveal-scale mx-auto max-w-[1280px] overflow-hidden rounded-3xl bg-[#e8ecf2] px-8 py-16 text-center md:px-16 shadow-[14px_14px_28px_#c8cfd8,-14px_-14px_28px_#ffffff]">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#2563eb]">
                            제국고등학교 • Jeguk Vocational High School
                        </p>

                        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold text-[#0f172a] md:text-5xl">
                            Siap Menjadi Tenaga Ahli Profesional Global?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#64748B]">
                            Become part of a community that believes in your
                            potential. Your next chapter begins at Jeguk.
                        </p>

                        <Link
                            href={dashboardUrl}
                            className="mt-8 inline-flex rounded-full bg-[#2563eb] px-9 py-4 text-sm font-bold text-white shadow-[6px_6px_14px_#c8cfd8,-6px_-6px_14px_#ffffff] transition-all hover:shadow-[inset_3px_3px_6px_#0f172a,inset_-3px_-3px_6px_#3b82f6]"
                        >
                            {isLoggedIn
                                ? "Go to Dashboard"
                                : "Access Student Portal"}
                        </Link>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="bg-[#e8ecf2] px-6 py-12 text-[#0f172a] lg:px-16 shadow-[inset_0px_8px_16px_#c8cfd8]">
                    <div className="reveal mx-auto flex max-w-[1280px] flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <p className="text-lg font-bold tracking-[0.15em]">
                                JEGUK VOCATIONAL HIGH SCHOOL
                            </p>
                            <p className="mt-1 text-sm text-[#64748B]">
                                제국직업고등학교 • Excellence Beyond Limits.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-6 text-sm font-semibold text-[#64748B]">
                            <a href="#about" className="hover:text-[#0f172a]">
                                About
                            </a>
                            <a
                                href="#programs"
                                className="hover:text-[#0f172a]"
                            >
                                Academics
                            </a>
                            <a
                                href="#facilities"
                                className="hover:text-[#0f172a]"
                            >
                                Facilities
                            </a>
                            <a
                                href="#features"
                                className="hover:text-[#0f172a]"
                            >
                                Features
                            </a>
                            <Link
                                href="/login"
                                className="hover:text-[#0f172a]"
                            >
                                Login
                            </Link>
                        </div>
                    </div>

                    <div className="mx-auto mt-10 max-w-[1280px] border-t border-[#c8cfd8] pt-6 text-xs text-[#64748B]">
                        © {new Date().getFullYear()} Jeguk High School. All
                        rights reserved.
                    </div>
                </footer>
            </div>
        </>
    );
}
