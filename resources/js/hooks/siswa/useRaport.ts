import { useState, useMemo, useCallback } from "react";
import { usePage } from "@inertiajs/react";

export interface ReportDetail {
    id: number;
    subject: string;
    teacher: string;
    score: number | null;
    grade: string | null;
    description: string | null;
}

export interface ReportItem {
    id: number;
    semester: string | null;
    academic_year: string | null;
    class_name: string | null;
    homeroom_teacher: string | null;
    gpa: number | null;
    rank: number | null;
    attendance: number | null;
    sick_count: number;
    permission_count: number;
    absent_count: number;
    status: string;
    notes: string | null;
    teacher_notes: string | null;
    published_at: string | null;
    details: ReportDetail[];
}

interface StudentReportProps {
    student?: {
        id: number;
        nisn?: string;
        user?: {
            name?: string;
            email?: string;
            avatar_url?: string | null;
        };
    };
    currentClass?: {
        name?: string;
    } | null;
    activeSemester?: {
        id: number;
        name?: string;
        academic_year?: string;
    } | null;
    reportCard?: ReportItem | null;
    reportHistory?: ReportItem[];
    classSize?: number;
    [key: string]: unknown;
}

export function useStudentReport() {
    const { props } = usePage();
    const pageProps = props as unknown as StudentReportProps;

    const [activeTab, setActiveTab] = useState<"current" | "archive">(
        "current",
    );
    const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    const [previewReport, setPreviewReport] =
        useState<ReportItem | null>(null);

    const reportCard = pageProps.reportCard ?? null;
    const history = pageProps.reportHistory ?? [];
    const classSize = pageProps.classSize ?? 0;

    const student = {
        name: pageProps.student?.user?.name ?? "-",
        nisn: pageProps.student?.nisn ?? "-",
        className:
            pageProps.currentClass?.name ?? reportCard?.class_name ?? "-",
        avatar: pageProps.student?.user?.avatar_url ?? null,
        gpa: reportCard?.gpa ?? null,
        rank: reportCard?.rank ?? null,
        attendance: reportCard?.attendance ?? null,
        homeroomTeacher: reportCard?.homeroom_teacher ?? "-",
        status: reportCard?.status ?? null,
        notes: reportCard?.notes ?? reportCard?.teacher_notes ?? null,
    };

    const activeYearLabel =
        pageProps.activeSemester?.academic_year ??
        reportCard?.academic_year ??
        "-";
    const activeSemesterLabel =
        pageProps.activeSemester?.name ?? reportCard?.semester ?? "-";

    const reportHistory = useMemo(() => {
        const list = [...history];

        return sortOrder === "desc" ? list : list.reverse();
    }, [history, sortOrder]);

    const allReports = useMemo(
        () => (reportCard ? [reportCard, ...reportHistory] : reportHistory),
        [reportCard, reportHistory],
    );

    const displayedReports =
        activeTab === "archive" ? allReports : reportHistory;

    const toggleSortOrder = useCallback(() => {
        setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
    }, []);

    const handlePrint = useCallback(() => {
        window.print();
    }, []);

    return {
        student,
        reportCard,
        activeYearLabel,
        activeSemesterLabel,
        classSize,
        activeTab,
        setActiveTab,
        sortOrder,
        toggleSortOrder,
        reportHistory: displayedReports,
        isQrModalOpen,
        setIsQrModalOpen,
        previewReport,
        setPreviewReport,
        handlePrint,
    };
}
