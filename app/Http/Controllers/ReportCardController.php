<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use App\Models\ReportCard;
use App\Models\SchoolClass;
use App\Models\Semester;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ReportCardController extends Controller
{
    /**
     * Rekap nilai untuk wali kelas.
     */
    public function rekapNilai(Request $request)
    {
        $teacher = $request->user()->teacher;

        $activeYear = AcademicYear::where('is_active', true)->first();
        $activeSemester = Semester::where('is_active', true)->first();

        if (! $teacher) {
            abort(403, 'Data guru tidak ditemukan.');
        }

        // Hanya mengambil kelas yang menjadi tanggung jawab wali kelas.
        // Tidak menggunakan fallback ke kelas pertama.
        $myClass = SchoolClass::with([
            'waliKelas.user',
            'students.user',
            'students.grades.assessment.teachingAssignment.subject',
        ])
            ->where('wali_kelas_id', $teacher->id)
            ->first();

        if (! $myClass) {
            return Inertia::render('wali-kelas/RekapNilaiPage', [
                'myClass' => null,
                'dbStudents' => [],
                'activeYear' => $activeYear,
                'activeSemester' => $activeSemester,
            ]);
        }

        $students = $myClass->students;

        // Hitung rata-rata nilai masing-masing siswa.
        $studentsWithScores = $students->map(function ($student) {
            $grades = $student->grades;

            $average = $grades->isNotEmpty()
                ? round($grades->avg('score'), 1)
                : 0;

            // Rekap nilai per mata pelajaran untuk ditampilkan di tabel & rapor.
            $subjectGrades = $grades
                ->groupBy(
                    fn ($grade) => $grade->assessment?->teachingAssignment?->subject?->name
                        ?? 'Mata Pelajaran'
                )
                ->map(fn ($subjectGrade) => (int) round($subjectGrade->avg('score')))
                ->toArray();

            return [
                'student' => $student,
                'grades' => $grades,
                'subjectGrades' => $subjectGrades,
                'average' => $average,
            ];
        });

        // Urutkan berdasarkan nilai tertinggi untuk menentukan peringkat.
        $sortedStudents = $studentsWithScores
            ->sortByDesc('average')
            ->values();

        $studentsData = $studentsWithScores->map(
            function ($item, $index) use ($activeYear, $sortedStudents) {
                $student = $item['student'];

                $report = ReportCard::query()
                    ->where('student_id', $student->id)
                    ->when(
                        $activeYear,
                        fn ($query) => $query->where(
                            'academic_year_id',
                            $activeYear->id
                        )
                    )
                    ->first();

                // Peringkat berdasarkan rata-rata nilai.
                $calculatedRank = $sortedStudents->search(
                    fn ($sortedItem) => $sortedItem['student']->id === $student->id
                );

                return [
                    'id' => (string) $student->id,
                    'name' => $student->user?->name ?? '-',
                    'nisn' => $student->nisn,
                    'gpa' => $report?->gpa ?? $item['average'],
                    'rank' => $report?->rank ?? ($calculatedRank + 1),
                    'notes' => $report?->notes ?? '',
                    'status' => $report?->status === 'published' ? 'Terbit' : 'Draft',
                    'grades' => $item['grades'],
                    'subjectGrades' => $item['subjectGrades'],
                ];
            }
        );

        return Inertia::render('wali-kelas/RekapNilaiPage', [
            'myClass' => $myClass,
            'dbStudents' => $studentsData,
            'activeYear' => $activeYear,
            'activeSemester' => $activeSemester,
        ]);
    }

    /**
     * Simpan atau terbitkan rapor siswa.
     */
    public function publish(Request $request)
    {
        $teacher = $request->user()->teacher;

        if (! $teacher) {
            abort(403, 'Data guru tidak ditemukan.');
        }

        $activeYear = AcademicYear::where('is_active', true)->first();

        if (! $activeYear) {
            return redirect()->back()->withErrors([
                'academic_year' => 'Belum ada tahun ajaran aktif.',
            ]);
        }

        $activeSemester = Semester::where(
            'academic_year_id',
            $activeYear->id
        )->where('is_active', true)->first()
            ?? Semester::where('academic_year_id', $activeYear->id)->first();

        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'school_class_id' => 'required|exists:school_classes,id',
            'gpa' => 'required|numeric|min:0|max:100',
            'rank' => 'nullable|integer|min:1',
            'notes' => 'nullable|string',
            'status' => 'required|in:Draft,Terbit',
        ]);

        // Pastikan kelas memang merupakan kelas wali kelas tersebut.
        $schoolClass = SchoolClass::where('id', $validated['school_class_id'])
            ->where('wali_kelas_id', $teacher->id)
            ->first();

        if (! $schoolClass) {
            abort(403, 'Lu tidak memiliki akses ke kelas ini.');
        }

        // Pastikan siswa benar-benar anggota kelas tersebut.
        $studentExists = $schoolClass->students()
            ->where('students.id', $validated['student_id'])
            ->exists();

        if (! $studentExists) {
            return redirect()->back()->withErrors([
                'student_id' => 'Siswa tidak terdaftar di kelas tersebut.',
            ]);
        }

        DB::transaction(function () use (
            $validated,
            $activeYear,
            $activeSemester,
            $teacher
        ) {
            $status = $validated['status'] === 'Terbit' ? 'published' : 'draft';

            $student = Student::find($validated['student_id']);
            $attendances = $student?->attendances()->get() ?? collect();
            $totalAttendance = $attendances->count();
            $presentAttendance = $attendances->where('status', 'present')->count();

            ReportCard::updateOrCreate(
                [
                    'academic_year_id' => $activeYear->id,
                    'student_id' => $validated['student_id'],
                ],
                [
                    'semester_id' => $activeSemester?->id,
                    'school_class_id' => $validated['school_class_id'],
                    'homeroom_teacher_id' => $teacher->id,
                    'gpa' => $validated['gpa'],
                    'rank' => $validated['rank'] ?? null,
                    'notes' => $validated['notes'] ?? null,
                    'status' => $status,
                    'published_at' => $status === 'published' ? now() : null,
                    'attendance_present' => $totalAttendance > 0
                        ? round(($presentAttendance / $totalAttendance) * 100, 2)
                        : null,
                    'sick_count' => $attendances->where('status', 'sick')->count(),
                    'permission_count' => $attendances->where('status', 'permission')->count(),
                    'absent_count' => $attendances->where('status', 'absent')->count(),
                ]
            );
        });

        return redirect()->back()->with(
            'success',
            'Rapor hasil belajar berhasil disimpan.'
        );
    }

    /**
     * Rapor untuk siswa yang sedang login.
     */
    public function studentReport(Request $request)
    {
        $student = $request->user()->student;

        if (! $student) {
            abort(404, 'Data siswa tidak ditemukan.');
        }

        $student->load('user');

        $activeYear = AcademicYear::where('is_active', true)->first();

        $activeSemester = Semester::with('academicYear')
            ->where('is_active', true)
            ->first()
            ?? ($activeYear
                ? Semester::with('academicYear')
                    ->where('academic_year_id', $activeYear->id)
                    ->orderBy('id')
                    ->first()
                : null);

        $classStudent = $student->classStudents()
            ->with('schoolClass')
            ->latest()
            ->first();

        $currentClass = $classStudent?->schoolClass;

        $reportCards = ReportCard::with([
            'semester.academicYear',
            'schoolClass',
            'homeroomAssignment.teacher.user',
            'homeroomTeacher.user',
            'details.teachingAssignment.subject',
            'details.teachingAssignment.teacher.user',
        ])
            ->where('student_id', $student->id)
            ->where('status', 'published')
            ->orderByDesc('semester_id')
            ->get();

        $currentReport = $activeSemester
            ? $reportCards->firstWhere('semester_id', $activeSemester->id)
            : null;

        $currentReport ??= $reportCards->first();

        $reportHistory = $reportCards
            ->reject(fn (ReportCard $report) => $currentReport
                && $report->id === $currentReport->id)
            ->values();

        return Inertia::render('siswa/RaporPage', [
            'student' => $student,
            'currentClass' => $currentClass,
            'activeSemester' => $activeSemester ? [
                'id' => $activeSemester->id,
                'name' => $activeSemester->name,
                'academic_year' => $activeSemester->academicYear?->name,
            ] : null,
            'reportCard' => $currentReport ? $this->presentReportCard($currentReport) : null,
            'reportHistory' => $reportHistory
                ->map(fn (ReportCard $report) => $this->presentReportCard($report))
                ->values(),
            'classSize' => $currentClass
                ? $currentClass->students()->count()
                : 0,
        ]);
    }

    /**
     * Format data rapor agar siap ditampilkan di portal siswa.
     *
     * @return array<string, mixed>
     */
    private function presentReportCard(ReportCard $reportCard): array
    {
        $details = $reportCard->details
            ->map(fn ($detail) => [
                'id' => $detail->id,
                'subject' => $detail->teachingAssignment?->subject?->name ?? '-',
                'teacher' => $detail->teachingAssignment?->teacher?->user?->name ?? '-',
                'score' => $detail->final_score !== null
                    ? (float) $detail->final_score
                    : null,
                'grade' => $detail->grade,
                'description' => $detail->description,
            ])
            ->values();

        $scores = $details
            ->pluck('score')
            ->filter(fn ($score) => $score !== null);

        $average = $reportCard->gpa !== null
            ? (float) $reportCard->gpa
            : ($scores->isNotEmpty() ? $scores->avg() : null);

        return [
            'id' => $reportCard->id,
            'semester' => $reportCard->semester?->name,
            'academic_year' => $reportCard->semester?->academicYear?->name,
            'class_name' => $reportCard->schoolClass?->name,
            'homeroom_teacher' => $reportCard->homeroomAssignment?->teacher?->user?->name
                ?? $reportCard->homeroomTeacher?->user?->name,
            'gpa' => $average !== null ? round($average, 2) : null,
            'rank' => $reportCard->rank,
            'attendance' => $reportCard->attendance_present !== null
                ? round((float) $reportCard->attendance_present, 2)
                : null,
            'sick_count' => (int) $reportCard->sick_count,
            'permission_count' => (int) $reportCard->permission_count,
            'absent_count' => (int) $reportCard->absent_count,
            'status' => $reportCard->status,
            'notes' => $reportCard->notes ?? $reportCard->teacher_notes,
            'teacher_notes' => $reportCard->teacher_notes,
            'published_at' => $reportCard->published_at?->toIso8601String(),
            'details' => $details,
        ];
    }
}
