<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use App\Models\Announcement;
use App\Models\Payment;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\StudentBill;
use App\Models\Teacher;
use App\Models\User;
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function index()
    {
        $activeYear = AcademicYear::with('semesters')
            ->where('is_active', true)
            ->first();

        $activities = Announcement::with('creator')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn(Announcement $announcement) => [
                'id' => 'announcement-' . $announcement->id,
                'user' => $announcement->creator?->name ?? 'Sistem',
                'role' => 'Pengumuman',
                'action' => $announcement->title,
                'timestamp' => $announcement->created_at?->diffForHumans() ?? '-',
                'ip' => null,
            ])
            ->values();

        $pendingPayments = Payment::where('status', 'pending');

        $billStatuses = StudentBill::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $paymentBreakdown = [
            ['label' => 'Lunas', 'value' => (int) ($billStatuses['paid'] ?? 0), 'color' => '#16a34a'],
            ['label' => 'Sebagian', 'value' => (int) ($billStatuses['partial'] ?? 0), 'color' => '#f59e0b'],
            ['label' => 'Belum Lunas', 'value' => (int) ($billStatuses['unpaid'] ?? 0), 'color' => '#dc2626'],
        ];

        return Inertia::render('admin/DashboardAdminPage', [
            'metrics' => [
                'totalStudents' => Student::count(),
                'totalTeachers' => Teacher::count(),
                'totalClasses' => SchoolClass::count(),
                'totalUsers' => User::count(),
                'pendingPayments' => (clone $pendingPayments)->count(),
                'unpaidAmount' => (float) (clone $pendingPayments)->sum('amount'),
            ],

            'activeYear' => $activeYear ? [
                'name' => $activeYear->name,
                'semester' => $activeYear->semesters
                    ->where('is_active', true)
                    ->first()?->name,
            ] : null,

            'activities' => $activities,

            'paymentBreakdown' => $paymentBreakdown,
        ]);
    }
}
